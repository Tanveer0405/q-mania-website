import React from 'react';
import { motion } from 'framer-motion'; // Assuming framer-motion would be installed

const Hero = () => {
    const heroStyle = {
        height: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px'
    };

    // Placeholder for particle background
    const particleContainer = {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: 'radial-gradient(circle at 50% 50%, #1a1f2e 0%, #0B0E14 70%)' // Subtle gradient as fallback
    };

    return (
        <section id="home" style={heroStyle}>
            <div style={particleContainer}>
                {/* In a real implementation with dependencies, we would use tsparticles or react-particles here */}
                {[...Array(20)].map((_, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        width: Math.random() * 4 + 1 + 'px',
                        height: Math.random() * 4 + 1 + 'px',
                        background: i % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        borderRadius: '50%',
                        opacity: Math.random() * 0.7,
                        boxShadow: `0 0 ${Math.random() * 10 + 5}px var(--accent-cyan)`
                    }} />
                ))}
            </div>

            <div style={{ textAlign: 'center', zIndex: 2, padding: '0 20px' }}>
                <h2 style={{
                    color: 'var(--accent-orange)',
                    letterSpacing: '3px',
                    fontSize: '1rem',
                    marginBottom: '1rem',
                    textTransform: 'uppercase'
                }}>
                    Welcome to the Singularity
                </h2>
                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    fontWeight: 800,
                    background: 'linear-gradient(to right, #fff, #a5a5a5)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '2rem',
                    lineHeight: 1.1
                }}>
                    EXPLORING THE <br />
                    <span className="text-gradient hover-glow">QUANTUM REALM</span>
                </h1>
                <p style={{
                    color: 'var(--text-muted)',
                    maxWidth: '600px',
                    margin: '0 auto 3rem',
                    fontSize: '1.1rem'
                }}>
                    Dive into the mysteries of entanglement, superposition, and quantum computing.
                    Q-Mania is where physics meets the future.
                </p>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <button style={{
                        padding: '1rem 2.5rem',
                        background: 'transparent',
                        border: '1px solid var(--accent-cyan)',
                        color: 'var(--accent-cyan)',
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '50px',
                        boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)'
                    }}>
                        Explore Events
                    </button>
                    <button style={{
                        padding: '1rem 2.5rem',
                        background: 'var(--accent-orange)',
                        color: '#000',
                        fontSize: '1rem',
                        fontWeight: 700,
                        borderRadius: '50px',
                    }}>
                        Join the Mania
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
