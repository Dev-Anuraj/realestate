import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export const revealOnScroll = (
    element: string | HTMLElement,
    options: gsap.TweenVars = {}
) => {
    return gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none',
            ...((options.scrollTrigger as object) || {}),
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        ...options,
    });
};

export const staggerReveal = (
    elements: string | HTMLElement[],
    options: gsap.TweenVars = {}
) => {
    return gsap.from(elements, {
        scrollTrigger: {
            trigger: Array.isArray(elements) ? elements[0] : elements,
            start: 'top 85%',
            toggleActions: 'play none none none',
            ...((options.scrollTrigger as object) || {}),
        },
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        ...options,
    });
};

export const parallaxEffect = (
    element: string | HTMLElement,
    options: gsap.TweenVars = {}
) => {
    return gsap.to(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            ...((options.scrollTrigger as object) || {}),
        },
        y: -100,
        ease: 'none',
        ...options,
    });
};

export const textReveal = (
    element: string | HTMLElement,
    delay: number = 0
) => {
    return gsap.from(element, {
        opacity: 0,
        y: 20,
        duration: 1,
        delay,
        ease: 'power3.out',
    });
};
