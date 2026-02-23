'use client';

import { ReactNode, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}

export default function AnimatedSection({
    children,
    className = '',
    delay = 0,
    y = 50
}: AnimatedSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!sectionRef.current) return;

        gsap.fromTo(sectionRef.current,
            { opacity: 0, y: y },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
                delay: delay
            }
        );
    }, [delay, y]);

    return (
        <div ref={sectionRef} className={className}>
            {children}
        </div>
    );
}
