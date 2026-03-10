import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
    const navRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        // Entrance animation
        gsap.fromTo(
            navRef.current,
            { y: -80, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
        );

        // Scroll shadow
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { href: '#hero', label: 'HOME' },
        { href: '#trailer', label: 'TRAILER' },
        { href: '#characters', label: 'OPERATIVES' },
        { href: '#weapons', label: 'ARSENAL' },
        { href: '#world', label: 'WORLD' },
        { href: '#preorder', label: 'PRE-ORDER' },
    ];

    return (
        <nav
            ref={navRef}
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
                padding: '0 6vw',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                height: '72px',
                background: scrolled
                    ? 'rgba(3,3,8,0.92)'
                    : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled
                    ? '1px solid rgba(0,212,255,0.1)'
                    : '1px solid transparent',
                transition: 'all 0.4s ease',
            }}
        >
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    width: 36, height: 36,
                    border: '2px solid #00d4ff',
                    position: 'relative',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    clipPath: 'polygon(0 6px, 6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)',
                    background: 'rgba(0,212,255,0.1)',
                }}>
                    <span style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: '0.9rem', color: '#00d4ff' }}>
                        N
                    </span>
                </div>
                <span style={{
                    fontFamily: 'Orbitron', fontWeight: 800, fontSize: '0.95rem',
                    letterSpacing: '3px', color: '#fff',
                    textShadow: '0 0 15px rgba(0,212,255,0.4)',
                }}>
                    NEXUS
                </span>
            </div>

            {/* Desktop links */}
            <div style={{
                display: 'flex', gap: '32px', alignItems: 'center',
            }}
                className="desktop-nav"
            >
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="nav-link"
                        style={{ textDecoration: 'none' }}
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <a href="#preorder">
                    <button
                        id="nav-preorder-btn"
                        style={{
                            fontFamily: 'Orbitron', fontWeight: 700,
                            fontSize: '0.65rem', letterSpacing: '2px',
                            border: '1px solid #00d4ff',
                            background: 'rgba(0,212,255,0.1)',
                            color: '#00d4ff', padding: '10px 24px',
                            cursor: 'pointer', transition: 'all 0.3s',
                            clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(0,212,255,0.25)';
                            e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,255,0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(0,212,255,0.1)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        PRE-ORDER
                    </button>
                </a>

                {/* Hamburger for mobile */}
                <button
                    id="nav-menu-btn"
                    onClick={() => setMenuOpen((o) => !o)}
                    style={{
                        display: 'none',
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: '8px',
                    }}
                    className="mobile-menu-btn"
                    aria-label="Toggle navigation menu"
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        {[0, 1, 2].map((i) => (
                            <div key={i} style={{
                                width: 24, height: 2,
                                background: '#00d4ff',
                                boxShadow: '0 0 6px #00d4ff',
                                transition: 'all 0.3s',
                            }} />
                        ))}
                    </div>
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div style={{
                    position: 'absolute', top: '72px', left: 0, right: 0,
                    background: 'rgba(3,3,8,0.97)', backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(0,212,255,0.2)',
                    padding: '24px 6vw',
                    display: 'flex', flexDirection: 'column', gap: '16px',
                }}>
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                            style={{ textDecoration: 'none', fontSize: '0.9rem', padding: '8px 0' }}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
