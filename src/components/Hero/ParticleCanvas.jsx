import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ParticleCanvas = () => {
    const canvasRef = useRef(null);
    const animRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Particles
        const particles = Array.from({ length: 120 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: -Math.random() * 0.5 - 0.1,
            size: Math.random() * 2.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.1,
            color: Math.random() > 0.5 ? '#00d4ff' : '#bf00ff',
            life: Math.random() * 200,
            maxLife: 200 + Math.random() * 200,
        }));

        // Smoke blobs
        const smokes = Array.from({ length: 8 }, () => ({
            x: Math.random() * canvas.width,
            y: canvas.height * (0.5 + Math.random() * 0.5),
            radius: 80 + Math.random() * 120,
            opacity: 0.03 + Math.random() * 0.04,
            vx: (Math.random() - 0.5) * 0.2,
            vy: -0.15 - Math.random() * 0.1,
        }));

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw smokes
            smokes.forEach((s) => {
                const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius);
                grad.addColorStop(0, `rgba(0, 200, 255, ${s.opacity})`);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fill();

                s.x += s.vx;
                s.y += s.vy;
                if (s.y + s.radius < 0) {
                    s.y = canvas.height + s.radius;
                    s.x = Math.random() * canvas.width;
                }
            });

            // Draw particles
            particles.forEach((p) => {
                const lifeRatio = p.life / p.maxLife;
                const alpha = p.opacity * Math.sin(lifeRatio * Math.PI);

                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.color;
                ctx.shadowBlur = 8;
                ctx.shadowColor = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                p.x += p.vx;
                p.y += p.vy;
                p.life++;

                if (p.life > p.maxLife) {
                    p.life = 0;
                    p.x = Math.random() * canvas.width;
                    p.y = canvas.height + 10;
                    p.vx = (Math.random() - 0.5) * 0.3;
                    p.vy = -Math.random() * 0.5 - 0.1;
                }
            });

            animRef.current = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resize);
            if (animRef.current) cancelAnimationFrame(animRef.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="particle-canvas"
            aria-hidden="true"
        />
    );
};

export default ParticleCanvas;
