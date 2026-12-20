import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const ndaSourceDir = path.join(rootDir, 'nda-content');
const ndaOutputDir = path.join(rootDir, 'src', 'data', 'nda');

const ITERATIONS = 200000;
const WEBP_QUALITY = '90';
const OPTIMIZABLE_EXTS = new Set(['.png', '.jpg', '.jpeg']);

const MIME_BY_EXT = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
};

async function encodeAssetDataUrl(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const originalMime = MIME_BY_EXT[ext] || 'application/octet-stream';
    const originalBytes = await fs.readFile(filePath);

    if (OPTIMIZABLE_EXTS.has(ext)) {
        try {
            const { stdout } = await execFileAsync(
                'ffmpeg',
                [
                    '-hide_banner',
                    '-loglevel', 'error',
                    '-i', filePath,
                    '-frames:v', '1',
                    '-c:v', 'libwebp',
                    '-quality', WEBP_QUALITY,
                    '-compression_level', '6',
                    '-f', 'webp',
                    'pipe:1',
                ],
                { encoding: 'buffer', maxBuffer: 50 * 1024 * 1024 }
            );
            if (stdout?.length > 0 && stdout.length < originalBytes.length) {
                return `data:image/webp;base64,${stdout.toString('base64')}`;
            }
        } catch {
            // Fall back to original bytes if ffmpeg is unavailable
        }
    }

    return `data:${originalMime};base64,${originalBytes.toString('base64')}`;
}

/**
 * Recursively resolves `{ "$asset": "relative/path" }` placeholders into base64 data URLs.
 */
async function resolveAssets(value, baseDir) {
    if (Array.isArray(value)) {
        return Promise.all(value.map((item) => resolveAssets(item, baseDir)));
    }
    if (value && typeof value === 'object') {
        if (typeof value.$asset === 'string') {
            const filePath = path.resolve(baseDir, value.$asset);
            return encodeAssetDataUrl(filePath);
        }
        const entries = await Promise.all(
            Object.entries(value).map(async ([k, v]) => [k, await resolveAssets(v, baseDir)])
        );
        return Object.fromEntries(entries);
    }
    return value;
}

/**
 * Encrypts a JSON-serializable object using PBKDF2-SHA256 + AES-256-GCM.
 */
function encryptPayload(payload, password) {
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = crypto.pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256');
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const plaintext = Buffer.from(JSON.stringify(payload), 'utf8');
    const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
    const authTag = cipher.getAuthTag();
    // Web Crypto AES-GCM expects ciphertext || authTag concatenated.
    const combined = Buffer.concat([encrypted, authTag]);

    return {
        v: 1,
        iter: ITERATIONS,
        salt: salt.toString('base64'),
        iv: iv.toString('base64'),
        data: combined.toString('base64'),
    };
}

async function main() {
    const password = process.env.NDA_PASSWORD || process.argv[2];
    if (!password) {
        console.error('Usage: NDA_PASSWORD=<password> node scripts/encrypt-nda.mjs [optional-id]');
        process.exit(1);
    }
    const targetId = process.argv[3];

    await fs.mkdir(ndaOutputDir, { recursive: true });
    const entries = await fs.readdir(ndaSourceDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory() && (!targetId || e.name === targetId));

    for (const dir of dirs) {
        const itemDir = path.join(ndaSourceDir, dir.name);
        const dataPath = path.join(itemDir, 'data.json');
        const raw = JSON.parse(await fs.readFile(dataPath, 'utf8'));
        const resolved = await resolveAssets(raw, itemDir);
        const encrypted = encryptPayload(resolved, password);
        const outPath = path.join(ndaOutputDir, `${dir.name}.enc.json`);
        await fs.writeFile(outPath, JSON.stringify(encrypted), 'utf8');
        console.log(`Encrypted ${dir.name} -> ${path.relative(rootDir, outPath)}`);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
