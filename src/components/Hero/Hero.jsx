import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revealFadeUp, revealSlide, staggerFade, parallaxY } from '../../animations/scrollAnimations';
import ParticleCanvas from './ParticleCanvas';
import ThreeBackground from './ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const buttonsRef = useRef(null);
    const characterRef = useRef(null);
    const badgeRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Mouse parallax
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            mousePos.current = { x, y };

            if (characterRef.current) {
                gsap.to(characterRef.current, {
                    x: x * 20,
                    y: y * 10,
                    duration: 0.8,
                    ease: 'power2.out',
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Entrance timeline
        const tl = gsap.timeline({ delay: 0.5 });
        tl.fromTo(
            badgeRef.current,
            { opacity: 0, y: -30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )
            .fromTo(
                titleRef.current,
                { opacity: 0, scale: 0.85, filter: 'blur(20px)' },
                { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power4.out' },
                '-=0.3'
            )
            .fromTo(
                subtitleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
                '-=0.6'
            )
            .fromTo(
                buttonsRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.6'
            );

        // Character floating
        gsap.to(characterRef.current, {
            y: '+=15',
            duration: 4,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });

        // Parallax on scroll
        parallaxY(characterRef.current, 80, { trigger: heroRef.current });

        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            id="hero"
            ref={heroRef}
            className="section scanlines"
            style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #030308 0%, #06060f 50%, #0a0a1a 100%)' }}
        >
            {/* Three.js background */}
            <ThreeBackground />

            {/* Particle System */}
            <ParticleCanvas />

            {/* Animated grid */}
            <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />

            {/* Vignette */}
            <div className="vignette" />

            {/* Radial gradient glow center */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(0,212,255,0.07) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            {/* Hero content */}
            <div style={{
                position: 'relative', zIndex: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                minHeight: '100vh', padding: '0 6vw',
                flexWrap: 'wrap', gap: '2rem',
            }}>
                {/* Left – text content */}
                <div style={{ flex: '1 1 480px', paddingTop: '80px' }}>
                    {/* Badge */}
                    <div ref={badgeRef} style={{ opacity: 0, marginBottom: '28px' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            fontFamily: 'Share Tech Mono', fontSize: '0.7rem', letterSpacing: '3px',
                            color: '#00d4ff', border: '1px solid rgba(0,212,255,0.3)',
                            padding: '8px 20px', background: 'rgba(0,212,255,0.05)',
                            clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
                        }}>
                            <span style={{ width: 8, height: 8, background: '#00d4ff', borderRadius: '50%', boxShadow: '0 0 10px #00d4ff', animation: 'pulse-glow 2s infinite' }} />
                            OFFICIAL GAME SITE · 2026
                        </span>
                    </div>

                    {/* Main title */}
                    <h1
                        ref={titleRef}
                        className="glitch"
                        data-text="NEXUS PROTOCOL"
                        style={{
                            opacity: 0,
                            fontFamily: 'Orbitron', fontWeight: 900,
                            fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
                            lineHeight: 0.9,
                            letterSpacing: '-2px',
                            color: '#ffffff',
                            textShadow: '0 0 30px rgba(0,212,255,0.4), 0 0 80px rgba(0,212,255,0.2)',
                            marginBottom: '24px',
                        }}
                    >
                        NEXUS<br />PROTOCOL
                    </h1>

                    {/* Tagline */}
                    <p ref={subtitleRef} style={{
                        opacity: 0,
                        fontFamily: 'Rajdhani', fontWeight: 400,
                        fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                        color: 'rgba(224,224,255,0.75)',
                        letterSpacing: '2px', textTransform: 'uppercase',
                        maxWidth: '520px', lineHeight: 1.7, marginBottom: '48px',
                    }}>
                        THE FUTURE IS BROKEN.<br />
                        <span style={{ color: '#00d4ff' }}>WE ARE THE ONLY LINE OF CODE</span><br />
                        STANDING BETWEEN HUMANITY AND OBLIVION.
                    </p>

                    {/* Buttons */}
                    <div ref={buttonsRef} style={{ opacity: 0, display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                        <a href="#preorder">
                            <button id="hero-preorder-btn" className="neon-btn neon-btn-primary">
                                PRE-ORDER NOW
                            </button>
                        </a>
                        <a href="#trailer">
                            <button id="hero-trailer-btn" className="neon-btn" style={{
                                display: 'flex', alignItems: 'center', gap: '12px',
                            }}>
                                <span style={{
                                    width: 0, height: 0,
                                    borderTop: '8px solid transparent',
                                    borderBottom: '8px solid transparent',
                                    borderLeft: '14px solid #00d4ff',
                                    filter: 'drop-shadow(0 0 6px #00d4ff)',
                                }} />
                                WATCH TRAILER
                            </button>
                        </a>
                    </div>

                    {/* Stats row */}
                    <div style={{
                        marginTop: '64px', display: 'flex', gap: '40px',
                        borderTop: '1px solid rgba(0,212,255,0.1)',
                        paddingTop: '28px',
                    }}>
                        {[
                            { val: '100+', label: 'HOURS OF GAMEPLAY' },
                            { val: '48', label: 'UNIQUE MISSIONS' },
                            { val: '2026', label: 'LAUNCH YEAR' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div style={{ fontFamily: 'Orbitron', fontWeight: 800, fontSize: '2rem', color: '#00d4ff' }}>
                                    {stat.val}
                                </div>
                                <div style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', letterSpacing: '2px', color: 'rgba(224,224,255,0.4)', marginTop: '4px' }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right – character */}
                <div ref={characterRef} style={{
                    flex: '1 1 360px', display: 'flex', justifyContent: 'center',
                    alignItems: 'flex-end', maxWidth: '580px', position: 'relative',
                }}>
                    {/* Glow glow-circle behind character */}
                    <div style={{
                        position: 'absolute', width: '120%', height: '120%',
                        background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.12) 0%, transparent 60%)',
                        zIndex: 0,
                    }} />
                    <img
                        src="/images/hero_character.png"
                        alt="NEXUS PROTOCOL Hero Character"
                        style={{
                            width: '100%', maxWidth: '520px',
                            objectFit: 'contain', position: 'relative', zIndex: 1,
                            filter: 'drop-shadow(0 0 40px rgba(0,212,255,0.4)) drop-shadow(0 20px 60px rgba(0,0,0,0.8))',
                        }}
                    />
                    {/* Corner decorations */}
                    <div className="corner-deco corner-deco-tl" />
                    <div className="corner-deco corner-deco-tr" />
                    <div className="corner-deco corner-deco-bl" />
                    <div className="corner-deco corner-deco-br" />
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px',
                background: 'linear-gradient(transparent, #030308)',
                zIndex: 5, pointerEvents: 'none',
            }} />

            {/* Scroll hint */}
            <div style={{
                position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
                zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
            }}>
                <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', letterSpacing: '3px', color: 'rgba(0,212,255,0.5)' }}>
                    SCROLL TO ENTER
                </span>
                <div style={{
                    width: 24, height: 38,
                    border: '1px solid rgba(0,212,255,0.4)', borderRadius: '12px',
                    position: 'relative', overflow: 'hidden',
                }}>
                    <div style={{
                        width: 4, height: 8,
                        background: '#00d4ff', borderRadius: '2px',
                        position: 'absolute', top: '6px', left: '50%', marginLeft: '-2px',
                        boxShadow: '0 0 8px #00d4ff',
                        animation: 'float 1.5s ease-in-out infinite',
                    }} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
