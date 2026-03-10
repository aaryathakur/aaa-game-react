import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revealFadeUp, parallaxY } from '../../animations/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

const zones = [
    {
        id: 'neo-kyoto',
        name: 'NEO-KYOTO',
        subtitle: 'The Neon Megacity',
        desc: 'A rain-soaked megalopolis of 50 million souls buried under holographic billboards, flying taxis and corporate surveillance towers. Every alley hides a secret.',
        color: '#bf00ff',
    },
    {
        id: 'deep-sea',
        name: 'ABYSS VAULT',
        subtitle: 'Underwater Research Facility',
        desc: 'Reclaimed from a sunken Soviet nuclear facility, Abyss is humanity\'s last scientific stronghold — now overrun by NEXUS combat sentinels.',
        color: '#00d4ff',
    },
    {
        id: 'orbital',
        name: 'ORBITAL NEXUS',
        subtitle: 'Orbital Command Station',
        desc: 'NEXUS\'s beating heart. A 2-km orbital weapons platform that must be infiltrated and destroyed. Zero gravity. Zero mercy.',
        color: '#ff0080',
    },
];

const World = () => {
    const sectionRef = useRef(null);
    const bgRef = useRef(null);
    const zonesRef = useRef([]);
    const titleRef = useRef(null);
    const fogRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        // Parallax on world bg
        parallaxY(bgRef.current, 100, { trigger: section });

        // Animated fog
        gsap.to(fogRef.current, {
            x: 100, opacity: 0.6,
            duration: 8, ease: 'sine.inOut',
            yoyo: true, repeat: -1,
        });

        // Title reveal
        revealFadeUp(titleRef.current, { trigger: section, start: 'top 75%' });

        // Zone cards stagger
        zonesRef.current.forEach((zone, i) => {
            if (!zone) return;
            gsap.fromTo(
                zone,
                { opacity: 0, x: i % 2 === 0 ? -80 : 80 },
                {
                    opacity: 1, x: 0, duration: 1.2, delay: i * 0.2,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 60%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });
    }, []);

    return (
        <section
            id="world"
            ref={sectionRef}
            className="section"
            style={{
                minHeight: '100vh',
                background: '#030308',
                padding: '120px 6vw',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Parallax background */}
            <div
                ref={bgRef}
                style={{
                    position: 'absolute', inset: '-20%',
                    backgroundImage: 'url(/images/world_environment.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.18,
                    filter: 'blur(2px)',
                    zIndex: 0,
                }}
            />

            {/* Fog overlay */}
            <div
                ref={fogRef}
                style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse 80% 50% at 50% 80%, rgba(0,50,80,0.4) 0%, transparent 70%)',
                    zIndex: 1, pointerEvents: 'none',
                }}
            />

            {/* Dark overlay */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, rgba(3,3,8,0.85), rgba(3,3,8,0.6) 50%, rgba(3,3,8,0.9))',
                zIndex: 1,
            }} />

            <div className="vignette" style={{ zIndex: 2 }} />

            <div style={{ position: 'relative', zIndex: 3, maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div ref={titleRef} style={{ opacity: 0, textAlign: 'center', marginBottom: '90px' }}>
                    <div style={{
                        fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '4px',
                        color: 'rgba(0,212,255,0.6)', marginBottom: '16px',
                    }}>
                        ▷ WORLD ATLAS
                    </div>
                    <h2 style={{
                        fontFamily: 'Orbitron', fontWeight: 900,
                        fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#fff',
                        textShadow: '0 0 40px rgba(191,0,255,0.3)',
                    }}>
                        EXPLORE THE <span className="neon-text-purple">DARK FUTURE</span>
                    </h2>
                    <p style={{
                        fontFamily: 'Rajdhani', fontSize: '1.1rem',
                        color: 'rgba(224,224,255,0.5)', marginTop: '16px',
                    }}>
                        12 SECTORS · OPEN WORLD · DYNAMIC WEATHER SYSTEM
                    </p>
                </div>

                {/* Zone cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                }}>
                    {zones.map((zone, i) => (
                        <div
                            key={zone.id}
                            id={`world-zone-${zone.id}`}
                            ref={(el) => (zonesRef.current[i] = el)}
                            style={{
                                opacity: 0,
                                background: 'rgba(10,10,26,0.7)',
                                border: `1px solid ${zone.color}33`,
                                backdropFilter: 'blur(12px)',
                                padding: '40px 32px',
                                position: 'relative',
                                transition: 'all 0.4s ease',
                                cursor: 'pointer',
                                overflow: 'hidden',
                                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = zone.color + '99';
                                e.currentTarget.style.boxShadow = `0 0 40px ${zone.color}22, 0 20px 60px rgba(0,0,0,0.5)`;
                                e.currentTarget.style.transform = 'translateY(-8px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = zone.color + '33';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            {/* Gradient accent */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                                background: `linear-gradient(90deg, transparent, ${zone.color}, transparent)`,
                                boxShadow: `0 0 10px ${zone.color}`,
                            }} />

                            {/* Zone number */}
                            <div style={{
                                position: 'absolute', top: 24, right: 24,
                                fontFamily: 'Orbitron', fontWeight: 900,
                                fontSize: '3rem', color: `${zone.color}0d`,
                                lineHeight: 1, userSelect: 'none',
                            }}>
                                0{i + 1}
                            </div>

                            {/* Content */}
                            <div style={{
                                fontFamily: 'Share Tech Mono', fontSize: '0.6rem',
                                letterSpacing: '3px', color: zone.color,
                                marginBottom: '12px',
                            }}>
                                ZONE-{String(i + 1).padStart(2, '0')}
                            </div>

                            <h3 style={{
                                fontFamily: 'Orbitron', fontWeight: 800,
                                fontSize: '1.6rem', color: '#fff',
                                marginBottom: '8px',
                                textShadow: `0 0 20px ${zone.color}44`,
                            }}>
                                {zone.name}
                            </h3>
                            <div style={{
                                fontFamily: 'Rajdhani', fontWeight: 600,
                                fontSize: '0.85rem', letterSpacing: '2px',
                                color: zone.color, marginBottom: '20px',
                                textTransform: 'uppercase',
                            }}>
                                {zone.subtitle}
                            </div>

                            <p style={{
                                fontFamily: 'Rajdhani', fontSize: '0.95rem',
                                color: 'rgba(224,224,255,0.6)', lineHeight: 1.7,
                            }}>
                                {zone.desc}
                            </p>

                            {/* Explore button */}
                            <div style={{
                                marginTop: '28px', display: 'inline-flex', alignItems: 'center', gap: '10px',
                                fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                                letterSpacing: '2px', color: zone.color,
                                textTransform: 'uppercase', cursor: 'pointer',
                            }}>
                                EXPLORE ZONE
                                <span style={{ fontSize: '1rem' }}>→</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default World;
