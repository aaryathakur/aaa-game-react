import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;

        const onMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: 'power3.out' });
        };

        // Lag ring
        const animate = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            gsap.set(ring, { x: ringX, y: ringY });
            requestAnimationFrame(animate);
        };

        // Hover effect on interactive elements
        const onEnter = () => {
            gsap.to(dot, { scale: 0.5, background: '#bf00ff', duration: 0.3 });
            gsap.to(ring, { scale: 2.5, borderColor: 'rgba(191,0,255,0.5)', duration: 0.3 });
        };
        const onLeave = () => {
            gsap.to(dot, { scale: 1, background: '#00d4ff', duration: 0.3 });
            gsap.to(ring, { scale: 1, borderColor: 'rgba(0,212,255,0.4)', duration: 0.3 });
        };

        const interactives = document.querySelectorAll(
            'a, button, [data-cursor-interact], input, textarea'
        );
        interactives.forEach((el) => {
            el.addEventListener('mouseenter', onEnter);
            el.addEventListener('mouseleave', onLeave);
        });

        window.addEventListener('mousemove', onMove);
        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(animId);
            interactives.forEach((el) => {
                el.removeEventListener('mouseenter', onEnter);
                el.removeEventListener('mouseleave', onLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor" />
            <div ref={ringRef} className="cursor-trail" />
        </>
    );
};

export default CustomCursor;
