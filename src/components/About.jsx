import React from 'react';

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 0', background: 'var(--bg-deep)' }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center'
            }}>
                {/* Left Column: Text */}
                <div>
                    <h4 style={{ color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '2px' }}>
                        Who We Are
                    </h4>
                    <h2 style={{ fontSize: '3rem', marginBottom: '30px', lineHeight: 1.2 }}>
                        Unraveling the Fabric of <span className="text-gradient">Reality</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '20px' }}>
                        Q-Mania is more than a club; it's a collective of curious minds dedicated to exploring the quantum realm.
                        From qubit processing to high-energy particle physics, we dive deep into the science that governs our universe.
                    </p>
                    <ul style={{ listStyle: 'none', color: 'var(--text-main)', marginTop: '30px' }}>
                        {['Quantum Workshops', 'Guest Lectures', 'Research Projects'].map((item, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', fontSize: '1.1rem' }}>
                                <span style={{
                                    color: 'var(--accent-cyan)',
                                    marginRight: '15px',
                                    fontSize: '1.5rem'
                                }}>›</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Column: Visual/3D Placeholder */}
                <div style={{
                    position: 'relative',
                    height: '500px',
                    background: 'linear-gradient(45deg, rgba(0, 243, 255, 0.1), rgba(188, 19, 254, 0.1))',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'hidden'
                }}>
                    {/* Abstract Quantum Circuit Visual - Pure CSS */}
                    <div style={{
                        width: '200px',
                        height: '200px',
                        border: '2px solid var(--accent-cyan)',
                        borderRadius: '50%',
                        position: 'absolute',
                        animation: 'spin 10s linear infinite'
                    }} />
                    <div style={{
                        width: '300px',
                        height: '300px',
                        border: '1px dashed var(--accent-purple)',
                        borderRadius: '50%',
                        position: 'absolute',
                        animation: 'spin-reverse 15s linear infinite'
                    }} />
                    <h3 style={{ zIndex: 2, background: 'rgba(0,0,0,0.5)', padding: '10px 20px', backdropFilter: 'blur(5px)' }}>
                        [3D Quantum Model]
                    </h3>

                    <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
            @keyframes spin-reverse { 100% { transform: rotate(-360deg); } }
          `}</style>
                </div>
            </div>
        </section>
    );
};

export default About;
