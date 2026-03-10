const Footer = () => (
    <footer style={{
        background: '#030308',
        borderTop: '1px solid rgba(0,212,255,0.1)',
        padding: '60px 6vw 40px',
        position: 'relative',
        overflow: 'hidden',
    }}>
        {/* Top gradient line */}
        <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, #00d4ff, #bf00ff, transparent)',
            boxShadow: '0 0 15px rgba(0,212,255,0.4)',
        }} />

        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '48px', marginBottom: '60px',
            }}>
                {/* Brand */}
                <div>
                    <h3 style={{
                        fontFamily: 'Orbitron', fontWeight: 900, fontSize: '1.4rem',
                        color: '#00d4ff', textShadow: '0 0 20px rgba(0,212,255,0.5)',
                        marginBottom: '16px',
                    }}>
                        NEXUS PROTOCOL
                    </h3>
                    <p style={{
                        fontFamily: 'Rajdhani', fontSize: '0.9rem',
                        color: 'rgba(224,224,255,0.4)', lineHeight: 1.7, maxWidth: '280px',
                    }}>
                        The most immersive cyberpunk gaming experience ever created. Enter the dark future.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                        {['𝕏', 'IG', 'YT', 'DC'].map((icon) => (
                            <button key={icon} style={{
                                width: 36, height: 36,
                                border: '1px solid rgba(0,212,255,0.2)',
                                background: 'rgba(0,212,255,0.05)',
                                color: '#00d4ff', fontFamily: 'Orbitron', fontSize: '0.65rem',
                                cursor: 'pointer', transition: 'all 0.3s',
                                clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'rgba(0,212,255,0.2)';
                                    e.currentTarget.style.boxShadow = '0 0 15px rgba(0,212,255,0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'rgba(0,212,255,0.05)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {icon}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Links columns */}
                {[
                    {
                        title: 'GAME',
                        links: ['Overview', 'Characters', 'Arsenal', 'World Map', 'Multiplayer'],
                    },
                    {
                        title: 'COMMUNITY',
                        links: ['Forums', 'Leaderboards', 'Events', 'Fan Art', 'Discord'],
                    },
                    {
                        title: 'SUPPORT',
                        links: ['FAQ', 'Contact Us', 'System Requirements', 'Accessibility', 'Press Kit'],
                    },
                ].map((col) => (
                    <div key={col.title}>
                        <h4 style={{
                            fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.7rem',
                            letterSpacing: '3px', color: 'rgba(0,212,255,0.7)',
                            marginBottom: '20px',
                        }}>
                            {col.title}
                        </h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {col.links.map((link) => (
                                <li key={link}>
                                    <a href="#" style={{
                                        fontFamily: 'Rajdhani', fontSize: '0.95rem',
                                        color: 'rgba(224,224,255,0.45)',
                                        textDecoration: 'none',
                                        transition: 'color 0.3s',
                                        display: 'flex', alignItems: 'center', gap: '8px',
                                    }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4ff')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(224,224,255,0.45)')}
                                    >
                                        <span style={{ color: 'rgba(0,212,255,0.3)', fontSize: '0.6rem' }}>▹</span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div style={{
                borderTop: '1px solid rgba(0,212,255,0.08)',
                paddingTop: '32px',
                display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px',
            }}>
                <span style={{
                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                    letterSpacing: '2px', color: 'rgba(224,224,255,0.25)',
                }}>
                    © 2026 NEXUS PROTOCOL STUDIOS. ALL RIGHTS RESERVED.
                </span>
                <span style={{
                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                    letterSpacing: '2px', color: 'rgba(0,212,255,0.3)',
                }}>
                    RATED M · MATURE 17+ · ESRB
                </span>
            </div>
        </div>
    </footer>
);

export default Footer;
