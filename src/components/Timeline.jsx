import React, { useRef, useEffect } from 'react';

const events = [
    { id: 1, year: '2023', title: 'Inception', description: 'Q-Mania was founded to bring quantum enthusiasts together.' },
    { id: 2, year: '2024', title: 'Quantum Leap Workshop', description: 'Our first major workshop introducing quantum circuits.' },
    { id: 3, year: '2024', title: 'Entanglement Hackathon', description: '24-hour coding sprint solving quantum algorithms.' },
    { id: 4, year: '2025', title: 'Schrodingers Cat Gala', description: 'A night of physics, fun, and uncertainty.' },
    { id: 5, year: 'Future', title: 'The Singularity', description: 'Upcoming global summit on AI and Quantum synergy.' },
];

const Timeline = () => {
    const scrollContainerRef = useRef(null);

    // Manual scroll handler for horizontal movement (optional enhancement)
    useEffect(() => {
        const el = scrollContainerRef.current;
        if (el) {
            const onWheel = (e) => {
                if (e.deltaY === 0) return;
                e.preventDefault();
                el.scrollTo({
                    left: el.scrollLeft + e.deltaY,
                    behavior: 'smooth'
                });
            };
            el.addEventListener('wheel', onWheel);
            return () => el.removeEventListener('wheel', onWheel);
        }
    }, []);

    return (
        <section id="journey" style={{
            padding: '100px 0',
            background: 'linear-gradient(to bottom, #0B0E14, #11151F)',
            overflow: 'hidden'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '2.5rem',
                    marginBottom: '50px',
                    borderLeft: '4px solid var(--accent-orange)',
                    paddingLeft: '20px'
                }}>Our Journey</h2>

                <div
                    ref={scrollContainerRef}
                    style={{
                        display: 'flex',
                        overflowX: 'auto',
                        gap: '100px',
                        padding: '50px 20px',
                        scrollSnapType: 'x mandatory',
                        scrollbarWidth: 'none', // Hide scrollbar for aesthetics
                        position: 'relative'
                    }}
                >
                    {/* Connector Line */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '0',
                        width: '200%', // Approximate width for line
                        height: '2px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        zIndex: 0,
                        transform: 'translateY(15px)' // Adjust to align with dots
                    }} />

                    {events.map((event) => (
                        <div key={event.id} style={{
                            minWidth: '300px',
                            scrollSnapAlign: 'center',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            {/* Node/Dot */}
                            <div style={{
                                width: '30px',
                                height: '30px',
                                background: 'var(--bg-deep)',
                                border: '2px solid var(--accent-cyan)',
                                borderRadius: '50%',
                                margin: '0 auto 20px',
                                position: 'relative',
                                boxShadow: '0 0 10px var(--accent-cyan)'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    width: '10px',
                                    height: '10px',
                                    background: 'var(--accent-purple)',
                                    borderRadius: '50%'
                                }} />
                            </div>

                            {/* Card */}
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                padding: '30px',
                                borderRadius: '16px',
                                backdropFilter: 'blur(10px)',
                                textAlign: 'center',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-10px)';
                                    e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                }}
                            >
                                <div style={{
                                    color: 'var(--accent-orange)',
                                    fontWeight: 800,
                                    fontSize: '1.2rem',
                                    marginBottom: '10px'
                                }}>
                                    {event.year}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{event.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
