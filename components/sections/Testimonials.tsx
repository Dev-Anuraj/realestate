'use client';

import { useState } from 'react';
import Image from 'next/image';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import AnimatedSection from '@/components/AnimatedSection';

const testimonials = [
    {
        name: 'Julianne Vasseur',
        role: 'Tech Entrepreneur',
        content: 'Working with Estate was a transformative experience. They understood our need for privacy and architectural significance perfectly. The off-market villa they found for us is truly a sanctuary.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
    },
    {
        name: 'David Rockefeller Jr.',
        role: 'Investment Banker',
        content: 'Their legal advisory team smoothed out a very complex international acquisition in record time. Professionalism at this level is rare in the real estate industry today.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
    }
];

export default function Testimonials() {
    const [active, setActive] = useState(0);

    const next = () => setActive((prev) => (prev + 1) % testimonials.length);
    const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 bg-[#0d0d0d] overflow-hidden">
            <div className="container mx-auto px-6">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-amber-500 text-sm uppercase tracking-[0.3em] font-medium mb-4">
                        Testimonials
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white">Trust from the Discerning</h3>
                </AnimatedSection>

                <div className="max-w-5xl mx-auto relative px-12">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center min-h-[400px]">
                        <div className="md:col-span-5 relative aspect-square md:aspect-[4/5] rounded-tl-[100px] overflow-hidden">
                            <Image
                                src={testimonials[active].image}
                                alt={testimonials[active].name}
                                fill
                                className="object-cover transition-opacity duration-1000"
                            />
                        </div>
                        <div className="md:col-span-7 space-y-8">
                            <div className="text-4xl text-amber-500 font-serif opacity-50">&quot;</div>
                            <p className="text-2xl md:text-3xl font-serif text-white italic leading-snug">
                                {testimonials[active].content}
                            </p>
                            <div>
                                <h4 className="text-xl text-white font-medium">{testimonials[active].name}</h4>
                                <p className="text-amber-500 text-xs uppercase tracking-[0.2em]">{testimonials[active].role}</p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
                        <button
                            onClick={prev}
                            className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-amber-600 hover:border-amber-600 transition-all pointer-events-auto"
                        >
                            <HiChevronLeft size={24} />
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-amber-600 hover:border-amber-600 transition-all pointer-events-auto"
                        >
                            <HiChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
