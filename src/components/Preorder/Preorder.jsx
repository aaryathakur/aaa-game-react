import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revealFadeUp } from '../../animations/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

// Launch: March 15, 2026
const LAUNCH_DATE = new Date('2026-03-15T00:00:00').getTime();

const Preorder = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const btnRef = useRef(null);
    const glowRef = useRef(null);
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

    // Countdown
    useEffect(() => {
        const tick = () => {
            const now = Date.now();
            const diff = Math.max(0, LAUNCH_DATE - now);
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                mins: Math.floor((diff % 3600000) / 60000),
                secs: Math.floor((diff % 60000) / 1000),
            });
        };
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);

    // Animations
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        revealFadeUp(titleRef.current, { trigger: section, start: 'top 70%' });

        // Button pulsing glow
        gsap.to(glowRef.current, {
            opacity: 0.6,
            scale: 1.5,
            duration: 1.8,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });

        // Entrance for btn
        gsap.fromTo(
            btnRef.current,
            { opacity: 0, y: 40, scale: 0.9 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 1, ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 60%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, []);

    const pad = (n) => String(n).padStart(2, '0');

    return (
        <section
            id="preorder"
            ref={sectionRef}
            className="section scanlines"
            style={{
                minHeight: '100vh',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column',
                background: 'linear-gradient(180deg, #030308, #060612 40%, #030308)',
                position: 'relative',
                overflow: 'hidden',
                padding: '80px 6vw',
                textAlign: 'center',
            }}
        >
            {/* Large neon grid bg */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `
          linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)
        `,
                backgroundSize: '40px 40px',
            }} />

            {/* Radial glow from center */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,212,255,0.06) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            {/* Corner decors */}
            <div className="corner-deco corner-deco-tl" style={{ top: 40, left: 40, width: 60, height: 60, opacity: 0.4 }} />
            <div className="corner-deco corner-deco-tr" style={{ top: 40, right: 40, width: 60, height: 60, opacity: 0.4 }} />
            <div className="corner-deco corner-deco-bl" style={{ bottom: 40, left: 40, width: 60, height: 60, opacity: 0.4 }} />
            <div className="corner-deco corner-deco-br" style={{ bottom: 40, right: 40, width: 60, height: 60, opacity: 0.4 }} />

            <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto' }}>
                {/* Label */}
                <div style={{
                    fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '5px',
                    color: 'rgba(0,212,255,0.6)', marginBottom: '24px',
                }}>
                    ▷ LIMITED EDITION ACCESS
                </div>

                {/* Title */}
                <div ref={titleRef} style={{ opacity: 0 }}>
                    <h2
                        className="glitch"
                        data-text="THE FUTURE AWAITS"
                        style={{
                            fontFamily: 'Orbitron', fontWeight: 900,
                            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                            color: '#fff', lineHeight: 0.9,
                            textShadow: '0 0 40px rgba(0,212,255,0.4)',
                            marginBottom: '24px',
                            letterSpacing: '-2px',
                        }}
                    >
                        THE FUTURE<br />AWAITS
                    </h2>
                    <p style={{
                        fontFamily: 'Rajdhani', fontSize: '1.15rem',
                        color: 'rgba(224,224,255,0.6)', lineHeight: 1.7,
                        maxWidth: '600px', margin: '0 auto 60px',
                    }}>
                        Secure your <span style={{ color: '#00d4ff' }}>Founding Operative</span> status. Pre-order before launch and receive exclusive cyberpunk starter pack, 2 bonus missions, and early access.
                    </p>
                </div>

                {/* Countdown */}
                <div style={{
                    display: 'flex', justifyContent: 'center', gap: '20px',
                    flexWrap: 'wrap', marginBottom: '60px',
                }}>
                    {[
                        { label: 'DAYS', val: timeLeft.days },
                        { label: 'HOURS', val: timeLeft.hours },
                        { label: 'MINS', val: timeLeft.mins },
                        { label: 'SECS', val: timeLeft.secs },
                    ].map((item, idx) => (
                        <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center',
                            }}>
                                <div style={{
                                    fontFamily: 'Orbitron', fontWeight: 900,
                                    fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                                    color: '#00d4ff',
                                    textShadow: '0 0 30px #00d4ff, 0 0 60px rgba(0,212,255,0.4)',
                                    lineHeight: 1,
                                    animation: 'countdown-pulse 1s ease-in-out infinite',
                                    animationDelay: `${idx * 0.25}s`,
                                    minWidth: '100px',
                                }}>
                                    {pad(item.val)}
                                </div>
                                <div style={{
                                    fontFamily: 'Share Tech Mono', fontSize: '0.6rem',
                                    letterSpacing: '3px', color: 'rgba(0,212,255,0.5)',
                                    marginTop: '10px',
                                }}>
                                    {item.label}
                                </div>
                            </div>
                            {idx < 3 && (
                                <div style={{
                                    fontFamily: 'Orbitron', fontWeight: 900,
                                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                    color: 'rgba(0,212,255,0.3)', lineHeight: 1,
                                }}>
                                    :
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div ref={btnRef} style={{ opacity: 0, position: 'relative', display: 'inline-block' }}>
                    {/* Glow blob */}
                    <div
                        ref={glowRef}
                        style={{
                            position: 'absolute', inset: '-30px',
                            background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.3), transparent 70%)',
                            borderRadius: '50%',
                            zIndex: 0, pointerEvents: 'none',
                        }}
                    />
                    <button
                        id="preorder-cta-btn"
                        className="neon-btn neon-btn-primary"
                        style={{ position: 'relative', zIndex: 1, fontSize: '1.1rem', letterSpacing: '4px', padding: '22px 72px' }}
                        onClick={() => alert('🎮 Pre-order system coming soon! Thank you for your interest!')}
                    >
                        PRE-ORDER NOW
                    </button>
                    <div style={{
                        marginTop: '20px',
                        fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                        letterSpacing: '2px', color: 'rgba(224,224,255,0.3)',
                    }}>
                        AVAILABLE ON PC · PS6 · XBOX SERIES X
                    </div>
                </div>

                {/* Edition cards */}
                <div style={{
                    display: 'flex', justifyContent: 'center', gap: '20px',
                    flexWrap: 'wrap', marginTop: '80px',
                }}>
                    {[
                        { name: 'STANDARD', price: '$59.99', color: 'rgba(224,224,255,0.4)', features: ['Base game', '2 starter weapons', 'Online multiplayer'] },
                        { name: 'OPERATOR', price: '$79.99', color: '#00d4ff', features: ['Base game', '5 exclusive weapons', '3 bonus missions', 'Season pass'] },
                        { name: 'NEXUS ELITE', price: '$99.99', color: '#bf00ff', features: ['Everything in Operator', '4K art book', 'Exclusive armor set', 'Early access + Beta'] },
                    ].map((edition) => (
                        <div key={edition.name} style={{
                            background: 'rgba(10,10,26,0.7)',
                            border: `1px solid ${edition.color}55`,
                            padding: '32px 28px',
                            minWidth: '200px', flex: '1 1 200px',
                            backdropFilter: 'blur(8px)',
                            transition: 'all 0.3s',
                            position: 'relative',
                            clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = edition.color + 'cc';
                                e.currentTarget.style.boxShadow = `0 0 40px ${edition.color}22`;
                                e.currentTarget.style.transform = 'translateY(-6px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = edition.color + '55';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{
                                fontFamily: 'Orbitron', fontWeight: 800,
                                fontSize: '0.85rem', letterSpacing: '3px',
                                color: edition.color, marginBottom: '12px',
                            }}>
                                {edition.name}
                            </div>
                            <div style={{
                                fontFamily: 'Orbitron', fontWeight: 900,
                                fontSize: '2rem', color: '#fff',
                                marginBottom: '20px',
                            }}>
                                {edition.price}
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {edition.features.map((f) => (
                                    <li key={f} style={{
                                        fontFamily: 'Rajdhani', fontSize: '0.9rem',
                                        color: 'rgba(224,224,255,0.6)',
                                        display: 'flex', alignItems: 'center', gap: '8px',
                                    }}>
                                        <span style={{ color: edition.color, fontSize: '0.8rem' }}>◈</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Preorder;
