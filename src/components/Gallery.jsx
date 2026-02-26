import React from 'react';

const Gallery = () => {
    const images = [1, 2, 3, 4, 5, 6]; // Placeholders

    return (
        <section id="gallery" style={{ padding: '100px 0', background: '#080A0F' }}>
            <div className="container">
                <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '60px' }}>
                    Relive the <span style={{ color: 'var(--accent-orange)' }}>Mania</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px'
                }}>
                    {images.map((item) => (
                        <div key={item} style={{
                            height: '250px',
                            background: '#1a1f2e',
                            borderRadius: '12px',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            group: 'hover'
                        }}
                            className="gallery-item"
                        >
                            <div style={{
                                width: '100%',
                                height: '100%',
                                background: `linear-gradient(45deg, #111, #222)`,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                color: '#555'
                            }}>
                                Event Photo {item}
                            </div>

                            {/* Overlay on hover (handled via CSS class in real app, inline here for simplicity) */}
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                padding: '20px',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)'
                            }}>
                                <h4 style={{ margin: 0 }}>Quantum Night {item}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
