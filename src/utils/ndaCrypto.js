const ndaAssetUrls = import.meta.glob('../data/nda/*.enc.json', {
    query: '?url',
    import: 'default',
    eager: true,
});

function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}

/**
 * Loads and decrypts an AES-256-GCM NDA payload using Web Crypto API.
 */
export async function unlockNdaPayload(ndaId, password) {
    if (!window.crypto?.subtle) {
        throw new Error('Decryption requires a secure context (HTTPS or localhost).');
    }

    const assetUrl = ndaAssetUrls[`../data/nda/${ndaId}.enc.json`];
    if (!assetUrl) {
        throw new Error(`Protected content bundle not found for "${ndaId}".`);
    }

    const response = await fetch(assetUrl);
    if (!response.ok) {
        throw new Error(`Failed to load protected content bundle for "${ndaId}" (${response.status}).`);
    }
    const bundle = await response.json();

    const salt = base64ToBytes(bundle.salt);
    const iv = base64ToBytes(bundle.iv);
    const ciphertext = base64ToBytes(bundle.data);

    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
        'raw',
        enc.encode(password),
        'PBKDF2',
        false,
        ['deriveKey']
    );

    const aesKey = await window.crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt,
            iterations: bundle.iter,
            hash: 'SHA-256',
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
    );

    const decryptedBuffer = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        aesKey,
        ciphertext
    );

    const jsonText = new TextDecoder().decode(decryptedBuffer);
    return JSON.parse(jsonText);
}
