import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './ProjectOverlay.css';

const getYouTubeEmbedUrl = (videoUrl) => {
    try {
        const url = new URL(videoUrl);
        if (url.hostname === 'youtu.be') {
            return `https://www.youtube.com/embed${url.pathname}`;
        }
        if (url.hostname.includes('youtube.com')) {
            const videoId = url.searchParams.get('v');
            if (videoId) return `https://www.youtube.com/embed/${videoId}`;
        }
        return videoUrl;
    } catch {
        return videoUrl.replace('watch?v=', 'embed/');
    }
};

const ProjectOverlay = ({
    project,
    activeModule = null,
    onSelectModule,
    lightbox = null,
    onOpenLightbox,
    onUpdateLightbox,
    onCloseLightbox,
    onClose,
    unlockedNdaMap = {},
    ndaSessionPassword = '',
    onUnlockNda
}) => {
    // Lock viewport scroll (both html and body) when modal is open and prevent layout shift
    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const originalHtmlOverflow = html.style.overflow;
        const originalBodyOverflow = body.style.overflow;
        const originalBodyPadding = body.style.paddingRight;

        const scrollbarWidth = window.innerWidth - html.clientWidth;
        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }
        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';

        return () => {
            html.style.overflow = originalHtmlOverflow;
            body.style.overflow = originalBodyOverflow;
            body.style.paddingRight = originalBodyPadding;
        };
    }, []);

    const overlayContentRef = useRef(null);
    const folderScrollRef = useRef(0);
    const touchStateRef = useRef(null);
    const suppressBackdropClickRef = useRef(false);
    const [swipeOffsetX, setSwipeOffsetX] = useState(0);
    const [ndaForm, setNdaForm] = useState({ id: null, password: '', error: '' });
    const [isUnlocking, setIsUnlocking] = useState(false);
    const [failedAutoUnlockId, setFailedAutoUnlockId] = useState(null);

    // Determine data to display (Main Project or Active Module)
    const rawDisplayData = activeModule || project;
    const activeNdaId = rawDisplayData?.ndaId;
    const ndaPassword = ndaForm.id === activeNdaId ? ndaForm.password : '';
    const ndaError = ndaForm.id === activeNdaId ? ndaForm.error : '';
    const unlockedPayload = activeNdaId ? unlockedNdaMap[activeNdaId] : null;
    const displayData = unlockedPayload ? { ...rawDisplayData, ...unlockedPayload } : rawDisplayData;
    const isNdaLocked = Boolean(activeNdaId && !unlockedPayload);
    const isAutoUnlocking = Boolean(
        isNdaLocked && ndaSessionPassword && failedAutoUnlockId !== activeNdaId
    );

    // Auto-unlock if the recruiter already unlocked another NDA section in this session
    useEffect(() => {
        if (!isAutoUnlocking || !onUnlockNda) return;
        let cancelled = false;
        onUnlockNda(activeNdaId, ndaSessionPassword).catch(() => {
            // Silently fall back to password prompt if this section uses a different password
            if (!cancelled) setFailedAutoUnlockId(activeNdaId);
        });
        return () => { cancelled = true; };
    }, [isAutoUnlocking, activeNdaId, ndaSessionPassword, onUnlockNda]);

    const handleNdaSubmit = async (e) => {
        e.preventDefault();
        if (!ndaPassword.trim() || !onUnlockNda) return;
        setIsUnlocking(true);
        setNdaForm({ id: activeNdaId, password: ndaPassword, error: '' });
        try {
            await onUnlockNda(activeNdaId, ndaPassword);
            setNdaForm({ id: activeNdaId, password: '', error: '' });
        } catch (err) {
            const errorMsg = err?.message?.includes('secure context')
                ? err.message
                : 'Incorrect password. Please try again.';
            setNdaForm((prev) => ({
                id: activeNdaId,
                password: prev.id === activeNdaId ? prev.password : '',
                error: errorMsg
            }));
        } finally {
            setIsUnlocking(false);
        }
    };

    const selectModule = useCallback((module) => {
        if (module && overlayContentRef.current) {
            folderScrollRef.current = overlayContentRef.current.scrollTop;
        }
        onSelectModule?.(module);
    }, [onSelectModule]);

    // Restore folder scroll position when returning from a module; start at top when opening a module
    useLayoutEffect(() => {
        if (!overlayContentRef.current) return;
        overlayContentRef.current.scrollTop = activeModule ? 0 : folderScrollRef.current;
    }, [activeModule]);

    const openLightbox = (content, galleryImages = displayData?.gallery) => {
        if (typeof content === 'number' && galleryImages?.length) {
            onOpenLightbox?.({ images: galleryImages, index: content });
        } else if (typeof content === 'string') {
            onOpenLightbox?.({ src: content });
        }
    };

    const closeLightbox = useCallback(() => {
        onCloseLightbox?.();
    }, [onCloseLightbox]);

    const nextImage = useCallback((e) => {
        e?.stopPropagation();
        onUpdateLightbox?.((prev) =>
            prev?.images ? { ...prev, index: (prev.index + 1) % prev.images.length } : prev
        );
    }, [onUpdateLightbox]);

    const prevImage = useCallback((e) => {
        e?.stopPropagation();
        onUpdateLightbox?.((prev) =>
            prev?.images ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : prev
        );
    }, [onUpdateLightbox]);

    const isLightboxOpen = lightbox !== null;
    const isGalleryLightbox = Boolean(lightbox?.images);

    const handleLightboxTouchStart = useCallback((e) => {
        if (!isGalleryLightbox || (lightbox?.images?.length ?? 0) <= 1) return;
        if (e.touches.length !== 1) {
            touchStateRef.current = null;
            setSwipeOffsetX(0);
            return;
        }
        if (e.target?.closest?.('button')) return;
        if (window.visualViewport && window.visualViewport.scale > 1.05) return;

        const touch = e.touches[0];
        // Leave the outer 24px edges free for the OS/browser back-swipe gesture
        if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;

        touchStateRef.current = {
            startX: touch.clientX,
            startY: touch.clientY,
            lastX: touch.clientX,
            isHorizontal: null
        };
    }, [isGalleryLightbox, lightbox?.images?.length]);

    const handleLightboxTouchMove = useCallback((e) => {
        const state = touchStateRef.current;
        if (!state) return;
        if (e.touches.length !== 1) {
            touchStateRef.current = null;
            setSwipeOffsetX(0);
            return;
        }

        const touch = e.touches[0];
        const dx = touch.clientX - state.startX;
        const dy = touch.clientY - state.startY;
        state.lastX = touch.clientX;

        if (state.isHorizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
            state.isHorizontal = Math.abs(dx) > Math.abs(dy) * 1.1;
        }

        if (state.isHorizontal) {
            setSwipeOffsetX(dx * 0.45);
        }
    }, []);

    const handleLightboxTouchEnd = useCallback(() => {
        const state = touchStateRef.current;
        touchStateRef.current = null;
        setSwipeOffsetX(0);
        if (!state || !state.isHorizontal) return;

        const dx = state.lastX - state.startX;
        if (Math.abs(dx) >= 45) {
            suppressBackdropClickRef.current = true;
            setTimeout(() => {
                suppressBackdropClickRef.current = false;
            }, 350);

            if (dx < 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
    }, [nextImage, prevImage]);

    const handleLightboxTouchCancel = useCallback(() => {
        touchStateRef.current = null;
        setSwipeOffsetX(0);
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isLightboxOpen) {
                if (isGalleryLightbox) {
                    if (e.key === 'ArrowRight') nextImage();
                    if (e.key === 'ArrowLeft') prevImage();
                }
                if (e.key === 'Escape') closeLightbox();
                return;
            }

            const isTyping = e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA';
            if (activeModule && e.key === 'Backspace' && !isTyping) {
                selectModule(null);
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, isGalleryLightbox, activeModule, selectModule, nextImage, prevImage, closeLightbox, onClose]);

    if (!project) return null;

    const currentLightboxImage = lightbox?.images ? lightbox.images[lightbox.index] : lightbox?.src;
    const technologies = displayData.technologies || project.technologies;

    const renderGalleryGrid = (images, titlePrefix) => (
        <div className="project-gallery-grid">
            {images.map((img, idx) => (
                <div
                    key={idx}
                    className="gallery-thumbnail"
                    onClick={() => openLightbox(idx, images)}
                >
                    <img src={img} alt={`${titlePrefix} gallery ${idx + 1}`} />
                </div>
            ))}
        </div>
    );

    const renderVideoBlock = (src, isInline = false) => (
        <div className={`overlay-video-container${isInline ? ' overlay-video-inline' : ''}`}>
            {(src.includes('youtube.com') || src.includes('youtu.be')) ? (
                <iframe
                    src={getYouTubeEmbedUrl(src)}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            ) : (
                <video src={src} controls />
            )}
        </div>
    );

    return (
        <div className="overlay-backdrop" onClick={onClose}>
            <div ref={overlayContentRef} className="overlay-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>×</button>

                {activeModule && (
                    <button className="back-btn" onClick={() => selectModule(null)}>
                        &#8592; Back to {project.title}
                    </button>
                )}

                <div className="overlay-image">
                    <img src={displayData.overlayImage || displayData.image} alt={displayData.title} />
                    <div className="overlay-category">{project.category} {activeModule ? ` / ${activeModule.title}` : ''}</div>
                </div>

                <div className="overlay-details">
                    <h2 className="overlay-title">{displayData.title}</h2>
                    <div className="overlay-description">
                        {!isNdaLocked && displayData.topVideoUrl && renderVideoBlock(displayData.topVideoUrl)}
                        <p>{displayData.description}</p>

                        {/* Module Grid - Only show if NO active module and project HAS modules */}
                        {!activeModule && project.modules && (
                            <div className="modules-grid">
                                {project.modules.map((module) => (
                                    <div
                                        key={module.id}
                                        className="module-card"
                                        onClick={() => selectModule(module)}
                                    >
                                        <div className="module-card-image">
                                            <img
                                                src={module.image}
                                                alt={module.title}
                                            />
                                        </div>
                                        <div className="module-card-body">
                                            <h4>{module.title}</h4>
                                            <p>{module.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {isNdaLocked ? (
                            <div className="nda-gate">
                                <div className="nda-gate-header">
                                    <span className="nda-lock-icon" aria-hidden="true">&#128274;</span>
                                    <h3>NDA Protected Content</h3>
                                </div>
                                {isAutoUnlocking ? (
                                    <p className="nda-gate-text">Unlocking protected content...</p>
                                ) : (
                                    <>
                                        <p className="nda-gate-text">
                                            This breakdown and its technical documentation are under NDA. Enter the access password to unlock.
                                        </p>
                                        <form className="nda-gate-form" onSubmit={handleNdaSubmit}>
                                            <input
                                                type="password"
                                                value={ndaPassword}
                                                onChange={(e) => setNdaForm({ id: activeNdaId, password: e.target.value, error: ndaError })}
                                                placeholder="Enter access password"
                                                aria-label="NDA access password"
                                                disabled={isUnlocking}
                                            />
                                            <button type="submit" className="btn btn-primary nda-unlock-btn" disabled={isUnlocking || !ndaPassword.trim()}>
                                                {isUnlocking ? 'Unlocking...' : 'Unlock'}
                                            </button>
                                        </form>
                                        {ndaError && <p className="nda-gate-error">{ndaError}</p>}
                                        <a
                                            href="#contact"
                                            className="nda-request-link"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onClose({ scrollToContact: true });
                                            }}
                                        >
                                            Need access? Request the password via Contact
                                        </a>
                                    </>
                                )}
                            </div>
                        ) : (
                            <>
                                {displayData.videoUrl && renderVideoBlock(displayData.videoUrl)}

                                {/* Render detailed content if available */}
                                {displayData.detailedContent && displayData.detailedContent.map((section, index) => (
                                    <div key={index} className="extended-text-section">
                                        {section.heading && <h3 className="overlay-subtitle">{section.heading}</h3>}

                                        {section.video && renderVideoBlock(section.video, true)}

                                        {section.text && <p className="extended-text">{section.text}</p>}

                                        {section.links && (
                                            <ul className="content-links-list">
                                                {section.links.map((link, linkIndex) => (
                                                    <li key={linkIndex}>
                                                        <a
                                                            href={link.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="content-link"
                                                        >
                                                            {link.text || link.url}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {section.image && (
                                            <div className="content-image-container">
                                                <img
                                                    src={section.image}
                                                    alt={section.heading || "Project detail"}
                                                    onClick={() => openLightbox(section.image)}
                                                />
                                            </div>
                                        )}

                                        {section.images && (
                                            <div className="content-images-grid">
                                                {section.images.map((img, imgIndex) => (
                                                    <div
                                                        key={imgIndex}
                                                        className="content-image-item"
                                                        onClick={() => openLightbox(imgIndex, section.images)}
                                                    >
                                                        <img
                                                            src={img}
                                                            alt={`Detail ${imgIndex + 1}`}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {section.gallery && section.gallery.length > 0 && renderGalleryGrid(section.gallery, section.heading || displayData.title)}
                                    </div>
                                ))}

                                {/* Fallback for placeholder text if no detail content is present */}
                                {!displayData.detailedContent && !displayData.videoUrl && !displayData.afterGalleryVideo && !displayData.gallery?.length && (!project.modules || activeModule) && (
                                    <p className="extended-text">
                                        No additional details available for this project yet.
                                    </p>
                                )}

                                {/* Image Gallery Thumbnails - Moved to bottom */}
                                {displayData.gallery && displayData.gallery.length > 0 && renderGalleryGrid(displayData.gallery, displayData.title)}

                                {displayData.afterGalleryVideo && renderVideoBlock(displayData.afterGalleryVideo)}

                                {technologies && technologies.length > 0 && (
                                    <div className="overlay-tags">
                                        {technologies.map((tech, index) => (
                                            <span key={index} className="tech-tag">{tech}</span>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                        {activeModule && (
                            <div className="overlay-bottom-nav">
                                <button type="button" className="back-btn-bottom" onClick={() => selectModule(null)}>
                                    &#8592; Back to {project.title}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && currentLightboxImage && (
                <div
                    className="lightbox-backdrop"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (suppressBackdropClickRef.current) {
                            suppressBackdropClickRef.current = false;
                            return;
                        }
                        closeLightbox();
                    }}
                    onTouchStart={handleLightboxTouchStart}
                    onTouchMove={handleLightboxTouchMove}
                    onTouchEnd={handleLightboxTouchEnd}
                    onTouchCancel={handleLightboxTouchCancel}
                >
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={closeLightbox}>×</button>

                        {isGalleryLightbox && lightbox.images.length > 1 && (
                            <button className="lightbox-nav prev" onClick={prevImage}>&#10094;</button>
                        )}

                        <img
                            src={currentLightboxImage}
                            alt={`Fullscreen view`}
                            draggable={false}
                            style={swipeOffsetX !== 0 ? { transform: `translateX(${swipeOffsetX}px)`, transition: 'none' } : undefined}
                        />

                        {isGalleryLightbox && lightbox.images.length > 1 && (
                            <button className="lightbox-nav next" onClick={nextImage}>&#10095;</button>
                        )}

                        {isGalleryLightbox && (
                            <div className="lightbox-counter">
                                {lightbox.index + 1} / {lightbox.images.length}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectOverlay;
