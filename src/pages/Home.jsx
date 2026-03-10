import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Trailer from '../components/Trailer/Trailer';
import Characters from '../components/Characters/Characters';
import Weapons from '../components/Weapons/Weapons';
import World from '../components/World/World';
import Preorder from '../components/Preorder/Preorder';
import Footer from '../components/Footer';

const SectionDivider = () => (
    <div style={{
        height: '2px',
        background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(191,0,255,0.4), transparent)',
        boxShadow: '0 0 15px rgba(0,212,255,0.3)',
        position: 'relative', zIndex: 10,
    }} />
);

const Home = () => {
    const [loading, setLoading] = useState(true);
    const loaderRef = useRef(null);
    const barRef = useRef(null);
    const loadTextRef = useRef(null);

    useEffect(() => {
        // Animate loader progress bar
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(loaderRef.current, {
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.inOut',
                    onComplete: () => setLoading(false),
                });
            },
        });

        tl.fromTo(barRef.current, { width: '0%' }, { width: '100%', duration: 2.2, ease: 'power2.inOut' });
    }, []);

    return (
        <>
            {/* Loading screen */}
            {loading && (
                <div
                    ref={loaderRef}
                    className="loading-screen scanlines"
                    role="status"
                    aria-label="Loading NEXUS PROTOCOL"
                >
                    <div style={{ textAlign: 'center', width: '100%', maxWidth: '400px', padding: '0 40px' }}>
                        {/* Logo */}
                        <div style={{
                            fontFamily: 'Orbitron', fontWeight: 900,
                            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                            color: '#00d4ff',
                            textShadow: '0 0 40px rgba(0,212,255,0.8)',
                            marginBottom: '8px',
                            animation: 'flicker 3s infinite',
                        }}>
                            NEXUS
                        </div>
                        <div style={{
                            fontFamily: 'Orbitron', fontWeight: 400,
                            fontSize: 'clamp(0.7rem, 2vw, 0.9rem)',
                            letterSpacing: '6px',
                            color: 'rgba(0,212,255,0.5)',
                            marginBottom: '48px',
                        }}>
                            PROTOCOL
                        </div>

                        {/* Progress bar */}
                        <div style={{
                            height: '2px', background: 'rgba(0,212,255,0.1)',
                            position: 'relative', overflow: 'hidden',
                            marginBottom: '16px',
                        }}>
                            <div
                                ref={barRef}
                                style={{
                                    height: '100%',
                                    background: 'linear-gradient(90deg, #00d4ff, #bf00ff)',
                                    boxShadow: '0 0 15px #00d4ff',
                                    position: 'relative',
                                }}
                            />
                        </div>

                        <div style={{
                            fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                            letterSpacing: '3px', color: 'rgba(0,212,255,0.4)',
                        }}>
                            INITIALIZING NEXUS SYSTEMS...
                        </div>
                    </div>
                </div>
            )}

            {/* Main page */}
            {!loading && (
                <main>
                    <Navbar />
                    <Hero />
                    <SectionDivider />
                    <Trailer />
                    <SectionDivider />
                    <Characters />
                    <SectionDivider />
                    <Weapons />
                    <SectionDivider />
                    <World />
                    <SectionDivider />
                    <Preorder />
                    <Footer />
                </main>
            )}
        </>
    );
};

export default Home;
