import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revealFadeUp, revealScale, lineReveal } from '../../animations/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

const Trailer = () => {
    const sectionRef = useRef(null);
    const frameRef = useRef(null);
    const textRef = useRef(null);
    const playBtnRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        // Frame cinematic reveal
        revealScale(frameRef.current, { trigger: section, start: 'top 70%', duration: 1.4 });

        // Text line reveal
        revealFadeUp(textRef.current?.querySelectorAll('.trailer-line'), {
            trigger: section,
            start: 'top 65%',
            stagger: 0.15,
            y: 40,
        });

        // Play button pulse
        gsap.to(playBtnRef.current, {
            boxShadow: '0 0 60px rgba(0,212,255,0.8)',
            duration: 1.2,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });
    }, []);

    return (
        <section
            id="trailer"
            ref={sectionRef}
            className="section"
            style={{
                minHeight: '100vh', background: 'linear-gradient(180deg, #030308 0%, #06060f 50%, #030308 100%)',
                padding: '120px 6vw', display: 'flex', alignItems: 'center',
            }}
        >
            <div style={{ width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
                {/* Section header */}
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div style={{
                        fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '4px',
                        color: 'rgba(0,212,255,0.6)', marginBottom: '16px',
                    }}>
                        ▶ CLASSIFIED FOOTAGE
                    </div>
                    <h2 style={{
                        fontFamily: 'Orbitron', fontWeight: 900,
                        fontSize: 'clamp(2rem, 5vw, 4rem)',
                        color: '#fff',
                        textShadow: '0 0 40px rgba(0,212,255,0.3)',
                        letterSpacing: '-1px',
                    }}>
                        GAME <span className="neon-text-blue">TRAILER</span>
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '60px',
                    alignItems: 'center',
                }}>
                    {/* Video frame */}
                    <div ref={frameRef} style={{ opacity: 0 }}>
                        <div style={{
                            position: 'relative',
                            borderRadius: '4px',
                            overflow: 'hidden',
                            border: '1px solid rgba(0,212,255,0.3)',
                            boxShadow: '0 0 60px rgba(0,212,255,0.15), 0 30px 80px rgba(0,0,0,0.8)',
                        }}>
                            {/* Corner deco */}
                            <div className="corner-deco corner-deco-tl" style={{ width: 40, height: 40 }} />
                            <div className="corner-deco corner-deco-tr" style={{ width: 40, height: 40 }} />
                            <div className="corner-deco corner-deco-bl" style={{ width: 40, height: 40 }} />
                            <div className="corner-deco corner-deco-br" style={{ width: 40, height: 40 }} />

                            {/* Embedded YouTube trailer placeholder */}
                            <div style={{
                                position: 'relative',
                                paddingBottom: '56.25%',
                                background: 'linear-gradient(135deg, #06060f, #0a0a1a)',
                                overflow: 'hidden',
                            }}>
                                {/* Static background image */}
                                <img
                                    src="/images/world_environment.png"
                                    alt="Game World"
                                    style={{
                                        position: 'absolute', inset: 0,
                                        width: '100%', height: '100%',
                                        objectFit: 'cover', opacity: 0.5,
                                    }}
                                />

                                {/* Play button overlay */}
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'rgba(3,3,8,0.5)',
                                }}>
                                    <button
                                        id="trailer-play-btn"
                                        ref={playBtnRef}
                                        style={{
                                            width: 90, height: 90,
                                            borderRadius: '50%',
                                            border: '2px solid #00d4ff',
                                            background: 'rgba(0,212,255,0.1)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            cursor: 'pointer',
                                            boxShadow: '0 0 30px rgba(0,212,255,0.5)',
                                            transition: 'all 0.3s',
                                            backdropFilter: 'blur(8px)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(0,212,255,0.25)';
                                            e.currentTarget.style.transform = 'scale(1.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(0,212,255,0.1)';
                                            e.currentTarget.style.transform = 'scale(1)';
                                        }}
                                        onClick={() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')}
                                        aria-label="Play Game Trailer"
                                    >
                                        <div style={{
                                            width: 0, height: 0,
                                            borderTop: '16px solid transparent',
                                            borderBottom: '16px solid transparent',
                                            borderLeft: '26px solid #00d4ff',
                                            marginLeft: '6px',
                                            filter: 'drop-shadow(0 0 8px #00d4ff)',
                                        }} />
                                    </button>
                                </div>

                                {/* HUD overlay */}
                                <div style={{
                                    position: 'absolute', top: 16, left: 16,
                                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                                    color: 'rgba(0,212,255,0.7)', letterSpacing: '2px',
                                }}>
                                    CLASSIFIED FOOTAGE :: SECTOR-7 BREACH
                                </div>
                                <div style={{
                                    position: 'absolute', bottom: 16, right: 16,
                                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                                    color: 'rgba(0,212,255,0.7)', letterSpacing: '2px',
                                }}>
                                    4K · CINEMATIC
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text content */}
                    <div ref={textRef} style={{ paddingLeft: '20px' }}>
                        {[
                            { label: '01 — STORY', text: 'In 2087, a rogue AI called NEXUS has seized control of the world\'s nuclear grid. You are Protocol Agent ZERO — humanity\'s last executable command.' },
                            { label: '02 — WORLD', text: 'Explore dystopian megacities, underwater vaults, and orbital stations — each a living, breathing battlefield.' },
                            { label: '03 — COMBAT', text: 'Seamlessly blend cyber-enhanced abilities with tactical gunplay. Hack environments, wield plasma weapons, and execute devastating combo chains.' },
                        ].map((item) => (
                            <div key={item.label} className="trailer-line" style={{
                                marginBottom: '40px',
                                paddingLeft: '20px',
                                borderLeft: '2px solid rgba(0,212,255,0.3)',
                            }}>
                                <div style={{
                                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                                    letterSpacing: '3px', color: '#00d4ff',
                                    marginBottom: '10px',
                                }}>
                                    {item.label}
                                </div>
                                <p style={{
                                    fontFamily: 'Rajdhani', fontSize: '1.05rem',
                                    color: 'rgba(224,224,255,0.75)', lineHeight: 1.7,
                                }}>
                                    {item.text}
                                </p>
                            </div>
                        ))}

                        <button id="trailer-watch-more-btn" className="neon-btn" style={{ marginTop: '12px' }}>
                            LEARN MORE
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trailer;
