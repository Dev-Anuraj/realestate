'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { textReveal } from '@/lib/animations';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Background zoom effect
        gsap.from('.hero-bg', {
            scale: 1.2,
            duration: 2.5,
            ease: 'power2.out',
        });

        // Text animations
        if (headlineRef.current) textReveal(headlineRef.current, 0.5);
        if (subtextRef.current) textReveal(subtextRef.current, 0.8);
        if (buttonRef.current) textReveal(buttonRef.current, 1.1);
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center">
            {/* Background Image */}
            <div className="hero-bg absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Estate Hero"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 z-10" />
            </div>

            <div className="container mx-auto px-6 relative z-20 pt-20">
                <div className="max-w-4xl">
                    <div className="text-reveal-mask">
                        <h1
                            ref={headlineRef}
                            className="text-6xl md:text-8xl font-serif text-white leading-[1.1] mb-8"
                        >
                            Defining the Art <br /> of <span className="text-amber-500 italic">Living.</span>
                        </h1>
                    </div>
                    <div className="text-reveal-mask">
                        <p
                            ref={subtextRef}
                            className="text-lg md:text-xl text-white/80 max-w-2xl font-light tracking-wide leading-relaxed mb-10"
                        >
                            Discover an exclusive collection of the world's most prestigious estates.
                            From sun-drenched coastal villas to sophisticated urban penthouses.
                        </p>
                    </div>
                    <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all duration-300 transform hover:scale-105 active:scale-95">
                            Explore Properties
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all duration-300">
                            Our Vision
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-4">Scroll</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-amber-500 to-transparent animate-bounce-slow" />
            </div>
        </section>
    );
}
