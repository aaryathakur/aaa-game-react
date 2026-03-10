import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade-in + slide-up reveal for any element.
 */
export function revealFadeUp(target, options = {}) {
    const {
        duration = 1,
        delay = 0,
        y = 60,
        stagger = 0,
        trigger,
        start = 'top 85%',
        scrub = false,
    } = options;

    const targets = typeof target === 'string' ? document.querySelectorAll(target) : target;

    if (!targets || (targets.length !== undefined && targets.length === 0)) return;

    gsap.fromTo(
        targets,
        { opacity: 0, y, filter: 'blur(4px)' },
        {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration,
            delay,
            stagger,
            ease: 'power3.out',
            scrollTrigger: trigger
                ? {
                    trigger,
                    start,
                    scrub,
                    toggleActions: 'play none none reverse',
                }
                : undefined,
        }
    );
}

/**
 * Slide in from left or right.
 */
export function revealSlide(target, direction = 'left', options = {}) {
    const { duration = 1, delay = 0, trigger, start = 'top 80%', stagger = 0.1 } = options;
    const x = direction === 'left' ? -100 : 100;

    const targets = typeof target === 'string' ? document.querySelectorAll(target) : target;
    if (!targets || targets.length === 0) return;

    gsap.fromTo(
        targets,
        { opacity: 0, x, filter: 'blur(8px)' },
        {
            opacity: 1,
            x: 0,
            filter: 'blur(0px)',
            duration,
            delay,
            stagger,
            ease: 'power4.out',
            scrollTrigger: trigger
                ? { trigger, start, toggleActions: 'play none none reverse' }
                : undefined,
        }
    );
}

/**
 * Stagger fade-in for grid items.
 */
export function staggerFade(target, options = {}) {
    const { duration = 0.8, stagger = 0.12, trigger, start = 'top 80%' } = options;

    const targets = typeof target === 'string' ? document.querySelectorAll(target) : target;
    if (!targets || targets.length === 0) return;

    gsap.fromTo(
        targets,
        { opacity: 0, y: 40, scale: 0.95 },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration,
            stagger,
            ease: 'power3.out',
            scrollTrigger: trigger
                ? { trigger, start, toggleActions: 'play none none reverse' }
                : undefined,
        }
    );
}

/**
 * Scale-in reveal.
 */
export function revealScale(target, options = {}) {
    const { duration = 1.2, delay = 0, trigger, start = 'top 70%' } = options;

    const targets = typeof target === 'string' ? document.querySelectorAll(target) : target;
    if (!targets || targets.length === 0) return;

    gsap.fromTo(
        targets,
        { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
        {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration,
            delay,
            ease: 'power4.out',
            scrollTrigger: trigger
                ? { trigger, start, toggleActions: 'play none none reverse' }
                : undefined,
        }
    );
}

/**
 * Parallax y-offset via ScrollTrigger scrub.
 */
export function parallaxY(target, yAmount = 100, options = {}) {
    const { trigger, start = 'top bottom', end = 'bottom top' } = options;

    const targets = typeof target === 'string' ? document.querySelectorAll(target) : target;
    if (!targets || targets.length === 0) return;

    gsap.fromTo(
        targets,
        { y: -yAmount / 2 },
        {
            y: yAmount / 2,
            ease: 'none',
            scrollTrigger: {
                trigger: trigger || targets[0],
                start,
                end,
                scrub: 1.5,
            },
        }
    );
}

/**
 * Text line-by-line reveal with SplitText simulation.
 */
export function lineReveal(target, options = {}) {
    const { trigger, start = 'top 80%', stagger = 0.1 } = options;

    const elements = typeof target === 'string' ? document.querySelectorAll(target) : [target];
    if (!elements || elements.length === 0) return;

    elements.forEach((el) => {
        const lines = el.innerText.split('\n').filter(Boolean);
        el.innerHTML = lines
            .map((line) => `<span class="line-wrap" style="overflow:hidden;display:block;"><span class="line-inner" style="display:block">${line}</span></span>`)
            .join('');

        const inners = el.querySelectorAll('.line-inner');
        gsap.fromTo(
            inners,
            { y: '110%', opacity: 0 },
            {
                y: '0%',
                opacity: 1,
                stagger,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: trigger
                    ? { trigger, start, toggleActions: 'play none none reverse' }
                    : undefined,
            }
        );
    });
}

/**
 * Number counter animation.
 */
export function animateCounter(element, end, options = {}) {
    const { duration = 2, trigger, start = 'top 80%' } = options;
    const obj = { val: 0 };

    gsap.to(obj, {
        val: end,
        duration,
        ease: 'power2.out',
        scrollTrigger: trigger
            ? { trigger, start, toggleActions: 'play none none none' }
            : undefined,
        onUpdate: () => {
            if (element) element.textContent = Math.round(obj.val).toLocaleString();
        },
    });
}

export { gsap, ScrollTrigger };
