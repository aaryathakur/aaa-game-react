import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const weapons = [
    {
        id: 'plasma-rifle',
        name: 'PLASMA RAZE',
        type: 'ASSAULT RIFLE',
        damage: 94,
        speed: 78,
        range: 86,
        image: '/images/weapon_plasma.png',
        color: '#00d4ff',
        desc: 'Ionized plasma accelerator with tri-burst hyperchamber.',
    },
    {
        id: 'void-cannon',
        name: 'VOID CANNON',
        type: 'HEAVY ORDNANCE',
        damage: 99,
        speed: 38,
        range: 72,
        image: '/images/weapon_plasma.png',
        color: '#bf00ff',
        desc: 'Singularity pulse weapon that collapses enemy shields.',
    },
    {
        id: 'neural-blade',
        name: 'NEURAL EDGE',
        type: 'MELEE',
        damage: 88,
        speed: 97,
        range: 25,
        image: '/images/weapon_plasma.png',
        color: '#00ff88',
        desc: 'Nano-edged blade that severs neural links with a single slash.',
    },
    {
        id: 'arc-pistol',
        name: 'ARC SIDEARM',
        type: 'PISTOL',
        damage: 70,
        speed: 95,
        range: 60,
        image: '/images/weapon_plasma.png',
        color: '#ff6600',
        desc: 'Compact yet lethal electromagnetic burst pistol.',
    },
    {
        id: 'sniper-ghost',
        name: 'GHOST MARK V',
        type: 'SNIPER',
        damage: 97,
        speed: 45,
        range: 99,
        image: '/images/weapon_plasma.png',
        color: '#ff0080',
        desc: 'Zero-sound, zero-signature rail rifle for silent takedowns.',
    },
    {
        id: 'scatter-drone',
        name: 'SCATTER DRONE',
        type: 'TACTICAL',
        damage: 82,
        speed: 88,
        range: 90,
        image: '/images/weapon_plasma.png',
        color: '#ffff00',
        desc: 'Autonomous recon drone with explosive payload capability.',
    },
];

const Weapons = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        cardsRef.current.forEach((card, i) => {
            if (!card) return;
            gsap.fromTo(
                card,
                { opacity: 0, y: 60, scale: 0.92 },
                {
                    opacity: 1, y: 0, scale: 1,
                    duration: 0.85, delay: (i % 3) * 0.12,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 65%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });
    }, []);

    return (
        <section
            id="weapons"
            ref={sectionRef}
            className="section"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(180deg, #030308, #0a0a1a 40%, #030308)',
                padding: '120px 6vw',
                position: 'relative',
            }}
        >
            {/* Decorative neon lines */}
            <div style={{
                position: 'absolute', top: 0, left: '50%',
                transform: 'translateX(-50%)',
                width: '1px', height: '80px',
                background: 'linear-gradient(#00d4ff, transparent)',
                boxShadow: '0 0 20px #00d4ff',
            }} />

            <div style={{ position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div style={{
                        fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '4px',
                        color: 'rgba(0,212,255,0.6)', marginBottom: '16px',
                    }}>
                        ▷ WEAPONS ARMORY
                    </div>
                    <h2 style={{
                        fontFamily: 'Orbitron', fontWeight: 900,
                        fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#fff',
                        textShadow: '0 0 40px rgba(0,212,255,0.3)',
                    }}>
                        YOUR <span className="neon-text-blue">ARSENAL</span>
                    </h2>
                    <p style={{
                        fontFamily: 'Rajdhani', fontSize: '1.1rem',
                        color: 'rgba(224,224,255,0.5)', marginTop: '16px',
                        letterSpacing: '1px',
                    }}>
                        32 DISTINCT WEAPONS · FULLY UPGRADEABLE · NEON-ENHANCED
                    </p>
                </div>

                {/* Weapons grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '24px',
                }}>
                    {weapons.map((weapon, i) => (
                        <div
                            key={weapon.id}
                            id={`weapon-${weapon.id}`}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className="weapon-card"
                            style={{ opacity: 0, padding: '28px', borderRadius: '2px', position: 'relative' }}
                        >
                            {/* Top accent line */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                                background: `linear-gradient(90deg, transparent, ${weapon.color}, transparent)`,
                                boxShadow: `0 0 10px ${weapon.color}`,
                            }} />

                            {/* Weapon type badge */}
                            <div style={{
                                fontFamily: 'Share Tech Mono', fontSize: '0.6rem', letterSpacing: '3px',
                                color: weapon.color, marginBottom: '16px',
                            }}>
                                [{weapon.type}]
                            </div>

                            {/* Weapon image */}
                            <div style={{
                                height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '20px', position: 'relative',
                            }}>
                                <img
                                    src={weapon.image}
                                    alt={weapon.name}
                                    style={{
                                        height: '100%', maxWidth: '100%', objectFit: 'contain',
                                        filter: `drop-shadow(0 0 15px ${weapon.color}66)`,
                                        transition: 'transform 0.4s, filter 0.4s',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'scale(1.1) rotate(-2deg)';
                                        e.currentTarget.style.filter = `drop-shadow(0 0 30px ${weapon.color})`;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                                        e.currentTarget.style.filter = `drop-shadow(0 0 15px ${weapon.color}66)`;
                                    }}
                                />
                                {/* Floating particles effect */}
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    background: `radial-gradient(ellipse at center, ${weapon.color}08, transparent)`,
                                }} />
                            </div>

                            {/* Info */}
                            <h3 style={{
                                fontFamily: 'Orbitron', fontWeight: 800,
                                fontSize: '1.2rem', color: weapon.color,
                                marginBottom: '8px',
                            }}>
                                {weapon.name}
                            </h3>
                            <p style={{
                                fontFamily: 'Rajdhani', fontSize: '0.9rem',
                                color: 'rgba(224,224,255,0.5)', lineHeight: 1.5,
                                marginBottom: '24px',
                            }}>
                                {weapon.desc}
                            </p>

                            {/* Mini stats */}
                            <div style={{ display: 'flex', gap: '12px' }}>
                                {[
                                    { label: 'DMG', val: weapon.damage },
                                    { label: 'SPD', val: weapon.speed },
                                    { label: 'RNG', val: weapon.range },
                                ].map((s) => (
                                    <div key={s.label} style={{
                                        flex: 1, background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.06)',
                                        padding: '10px 8px', textAlign: 'center',
                                    }}>
                                        <div style={{
                                            fontFamily: 'Orbitron', fontWeight: 700,
                                            fontSize: '1.1rem', color: weapon.color,
                                        }}>
                                            {s.val}
                                        </div>
                                        <div style={{
                                            fontFamily: 'Share Tech Mono', fontSize: '0.55rem',
                                            letterSpacing: '2px', color: 'rgba(224,224,255,0.35)',
                                            marginTop: '4px',
                                        }}>
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Weapons;
