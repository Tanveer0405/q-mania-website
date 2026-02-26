import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: '#05070A',
            padding: '60px 0 20px',
            borderTop: '1px solid #1a1f2e',
            color: '#888'
        }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px' }}>
                <div style={{ maxWidth: '300px' }}>
                    <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '20px' }}>
                        Q-MANIA
                    </h3>
                    <p>
                        Exploring the boundaries of physics and technology.
                        Join us in the quest for the ultimate truth.
                    </p>
                </div>

                <div>
                    <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none' }}>
                        {['Home', 'Events', 'Team', 'Contact'].map(link => (
                            <li key={link} style={{ marginBottom: '10px' }}>
                                <a href="#" style={{ transition: 'color 0.2s', cursor: 'pointer' }}>{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 style={{ color: '#fff', marginBottom: '20px' }}>Contact</h4>
                    <p style={{ marginBottom: '10px' }}>NIT Jalandhar, Punjab</p>
                    <p style={{ marginBottom: '10px' }}>qmania@nitj.ac.in</p>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                        {/* Social Placeholders */}
                        {['IG', 'LI', 'TW'].map(social => (
                            <div key={social} style={{
                                width: '40px',
                                height: '40px',
                                background: '#1a1f2e',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                color: '#fff',
                                cursor: 'pointer'
                            }}>
                                {social}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{
                textAlign: 'center',
                marginTop: '60px',
                paddingTop: '20px',
                borderTop: '1px solid #111',
                fontSize: '0.9rem'
            }}>
                <p>&copy; {new Date().getFullYear()} Q-Mania. Made by the <span style={{ color: 'var(--accent-orange)' }}>Singularity Division</span>.</p>
            </div>
        </footer>
    );
};

export default Footer;
