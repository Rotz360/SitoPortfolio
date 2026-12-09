import React, { useCallback, useEffect, useState } from 'react';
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

const ProjectOverlay = ({ project, onClose }) => {
    // Lock body scroll when modal is open and prevent layout shift
    useEffect(() => {
        const originalPadding = document.body.style.paddingRight;
        const originalOverflow = document.body.style.overflow;

        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.paddingRight = originalPadding;
            document.body.style.overflow = originalOverflow;
        };
    }, []);

    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [standaloneImage, setStandaloneImage] = useState(null);
    const [activeModule, setActiveModule] = useState(null);

    const openLightbox = (content) => {
        if (typeof content === 'number') {
            setSelectedImageIndex(content);
            setStandaloneImage(null);
        } else {
            setStandaloneImage(content);
            setSelectedImageIndex(null);
        }
    };

    const closeLightbox = useCallback(() => {
        setSelectedImageIndex(null);
        setStandaloneImage(null);
    }, []);

    // Determine data to display (Main Project or Active Module)
    const displayData = activeModule || project;
    const galleryLength = displayData?.gallery?.length ?? 0;

    const nextImage = useCallback((e) => {
        e?.stopPropagation();
        if (galleryLength > 0) {
            setSelectedImageIndex((prev) => (prev !== null ? (prev + 1) % galleryLength : null));
        }
    }, [galleryLength]);

    const prevImage = useCallback((e) => {
        e?.stopPropagation();
        if (galleryLength > 0) {
            setSelectedImageIndex((prev) => (prev !== null ? (prev - 1 + galleryLength) % galleryLength : null));
        }
    }, [galleryLength]);

    const isLightboxOpen = selectedImageIndex !== null || standaloneImage !== null;

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isLightboxOpen) {
                if (selectedImageIndex !== null) {
                    if (e.key === 'ArrowRight') nextImage();
                    if (e.key === 'ArrowLeft') prevImage();
                }
                if (e.key === 'Escape') closeLightbox();
                return;
            }

            if (activeModule && e.key === 'Backspace') {
                setActiveModule(null);
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, selectedImageIndex, activeModule, nextImage, prevImage, closeLightbox, onClose]);

    if (!project) return null;

    const currentLightboxImage = selectedImageIndex !== null && displayData?.gallery ? displayData.gallery[selectedImageIndex] : standaloneImage;
    const technologies = displayData.technologies || project.technologies;

    return (
        <div className="overlay-backdrop" onClick={onClose}>
            <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>×</button>

                {activeModule && (
                    <button className="back-btn" onClick={() => setActiveModule(null)}>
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
                        <p>{displayData.description}</p>

                        {/* Module Grid - Only show if NO active module and project HAS modules */}
                        {!activeModule && project.modules && (
                            <div className="modules-grid">
                                {project.modules.map((module) => (
                                    <div
                                        key={module.id}
                                        className="module-card"
                                        onClick={() => setActiveModule(module)}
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

                        {displayData.videoUrl && (
                            <div className="overlay-video-container">
                                <iframe
                                    src={getYouTubeEmbedUrl(displayData.videoUrl)}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        )}

                        {/* Render detailed content if available */}
                        {displayData.detailedContent && displayData.detailedContent.map((section, index) => (
                            <div key={index} className="extended-text-section">
                                {section.heading && <h3 className="overlay-subtitle">{section.heading}</h3>}

                                {section.video && (
                                    <div className="overlay-video-container overlay-video-inline">
                                        {(section.video.includes('youtube.com') || section.video.includes('youtu.be')) ? (
                                            <iframe
                                                src={getYouTubeEmbedUrl(section.video)}
                                                title="YouTube video player"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            ></iframe>
                                        ) : (
                                            <video
                                                src={section.video}
                                                controls
                                            />
                                        )}
                                    </div>
                                )}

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
                                    <div className="content-image-container" style={{ marginBottom: '1rem' }}>
                                        <img
                                            src={section.image}
                                            alt={section.heading || "Project detail"}
                                            style={{ width: '100%', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}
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
                                                onClick={() => openLightbox(img)}
                                            >
                                                <img
                                                    src={img}
                                                    alt={`Detail ${imgIndex + 1}`}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Fallback for placeholder text if no detail content is present */}
                        {!displayData.detailedContent && !displayData.videoUrl && (!project.modules || activeModule) && (
                            <p className="extended-text">
                                No additional details available for this project yet.
                            </p>
                        )}

                        {/* Image Gallery Thumbnails - Moved to bottom */}
                        {displayData.gallery && displayData.gallery.length > 0 && (
                            <div className="project-gallery-grid">
                                {displayData.gallery.map((img, index) => (
                                    <div
                                        key={index}
                                        className="gallery-thumbnail"
                                        onClick={() => openLightbox(index)}
                                    >
                                        <img src={img} alt={`${displayData.title} gallery ${index + 1}`} />
                                    </div>
                                ))}
                            </div>
                        )}

                        {technologies && technologies.length > 0 && (
                            <div className="overlay-tags">
                                {technologies.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && currentLightboxImage && (
                <div className="lightbox-backdrop" onClick={(e) => { e.stopPropagation(); closeLightbox(); }}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={closeLightbox}>×</button>

                        {selectedImageIndex !== null && displayData?.gallery?.length > 1 && (
                            <button className="lightbox-nav prev" onClick={prevImage}>&#10094;</button>
                        )}

                        <img src={currentLightboxImage} alt={`Fullscreen view`} />

                        {selectedImageIndex !== null && displayData?.gallery?.length > 1 && (
                            <button className="lightbox-nav next" onClick={nextImage}>&#10095;</button>
                        )}

                        {selectedImageIndex !== null && displayData?.gallery && (
                            <div className="lightbox-counter">
                                {selectedImageIndex + 1} / {displayData.gallery.length}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectOverlay;
