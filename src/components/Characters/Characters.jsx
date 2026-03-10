import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const characters = [
    {
        id: 'ghost',
        name: 'GHOST-7',
        role: 'INFILTRATOR',
        image: '/images/hero_character.png',
        color: '#00d4ff',
        bio: 'Elite cyber-operative equipped with stealth cloaking and neural override capabilities.',
        stats: [
            { label: 'STEALTH', val: 95 },
            { label: 'HACKING', val: 88 },
            { label: 'COMBAT', val: 72 },
            { label: 'AGILITY', val: 91 },
        ],
    },
    {
        id: 'blaze',
        name: 'BLAZE-X',
        role: 'JUGGERNAUT',
        image: '/images/character_2.png',
        color: '#ff6600',
        bio: 'Heavy assault unit with plasma-boosted exo-armor and explosive ordinance mastery.',
        stats: [
            { label: 'FIREPOWER', val: 97 },
            { label: 'ARMOR', val: 93 },
            { label: 'SPEED', val: 55 },
            { label: 'COMBAT', val: 90 },
        ],
    },
    {
        id: 'cipher',
        name: 'CIPHER',
        role: 'TACTICIAN',
        image: '/images/character_3.png',
        color: '#00ff88',
        bio: 'Holographic strategist controlling the battlefield through AI prediction and drone swarms.',
        stats: [
            { label: 'TACTICS', val: 99 },
            { label: 'DRONES', val: 92 },
            { label: 'HACKING', val: 85 },
            { label: 'COMBAT', val: 68 },
        ],
    },
];

const Characters = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const fromX = i === 0 ? -120 : i === 2 ? 120 : 0;
            const fromY = i === 1 ? 80 : 0;

            gsap.fromTo(
                card,
                { opacity: 0, x: fromX, y: fromY, filter: 'blur(10px)' },
                {
                    opacity: 1, x: 0, y: 0, filter: 'blur(0px)',
                    duration: 1.2, delay: i * 0.15,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Stat bar fills
            const bars = card.querySelectorAll('.stat-bar-fill');
            bars.forEach((bar) => {
                const targetWidth = bar.dataset.width;
                gsap.fromTo(
                    bar,
                    { width: '0%' },
                    {
                        width: targetWidth + '%',
                        duration: 1.4,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 60%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            });
        });
    }, []);

    return (
        <section
            id="characters"
            ref={sectionRef}
            className="section"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(180deg, #030308, #06060f 30%, #0a0a1a 60%, #030308)',
                padding: '120px 6vw',
            }}
        >
            {/* Grid background */}
            <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.2 }} />
            <div className="vignette" />

            <div style={{ position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div style={{
                        fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '4px',
                        color: 'rgba(0,212,255,0.6)', marginBottom: '16px',
                    }}>
                        ▷ OPERATIVE ROSTER
                    </div>
                    <h2 style={{
                        fontFamily: 'Orbitron', fontWeight: 900,
                        fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#fff',
                        textShadow: '0 0 40px rgba(0,212,255,0.3)',
                    }}>
                        CHOOSE YOUR <span className="neon-text-purple">OPERATIVE</span>
                    </h2>
                </div>

                {/* Character cards grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                }}>
                    {characters.map((char, i) => (
                        <div
                            key={char.id}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className="character-card"
                            style={{ opacity: 0, padding: '0 0 32px 0', cursor: 'pointer' }}
                            id={`character-card-${char.id}`}
                        >
                            {/* Image */}
                            <div style={{
                                height: '340px', overflow: 'hidden', position: 'relative',
                                background: `radial-gradient(ellipse at bottom, ${char.color}22, transparent)`,
                            }}>
                                <img
                                    src={char.image}
                                    alt={char.name}
                                    style={{
                                        width: '100%', height: '100%', objectFit: 'cover',
                                        objectPosition: 'top',
                                        transition: 'transform 0.6s ease',
                                        filter: `drop-shadow(0 0 20px ${char.color}66)`,
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                                />

                                {/* Role badge */}
                                <div style={{
                                    position: 'absolute', top: 16, right: 16,
                                    fontFamily: 'Share Tech Mono', fontSize: '0.6rem', letterSpacing: '2px',
                                    color: char.color, border: `1px solid ${char.color}55`,
                                    padding: '5px 12px', background: 'rgba(3,3,8,0.8)',
                                }}>
                                    {char.role}
                                </div>
                            </div>

                            {/* Info */}
                            <div style={{ padding: '28px 28px 0' }}>
                                <h3 style={{
                                    fontFamily: 'Orbitron', fontWeight: 800,
                                    fontSize: '1.6rem', color: char.color,
                                    textShadow: `0 0 20px ${char.color}66`,
                                    marginBottom: '12px',
                                }}>
                                    {char.name}
                                </h3>
                                <p style={{
                                    fontFamily: 'Rajdhani', fontSize: '0.95rem',
                                    color: 'rgba(224,224,255,0.6)', lineHeight: 1.6,
                                    marginBottom: '24px',
                                }}>
                                    {char.bio}
                                </p>

                                {/* Stats */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                    {char.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <div style={{
                                                display: 'flex', justifyContent: 'space-between',
                                                fontFamily: 'Share Tech Mono', fontSize: '0.6rem',
                                                letterSpacing: '2px', color: 'rgba(224,224,255,0.5)',
                                                marginBottom: '6px',
                                            }}>
                                                <span>{stat.label}</span>
                                                <span style={{ color: char.color }}>{stat.val}</span>
                                            </div>
                                            <div className="stat-bar">
                                                <div
                                                    className="stat-bar-fill"
                                                    data-width={stat.val}
                                                    style={{
                                                        width: '0%',
                                                        background: `linear-gradient(90deg, ${char.color}88, ${char.color})`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Characters;
