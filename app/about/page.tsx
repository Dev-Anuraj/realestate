'use client';

import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

export default function AboutPage() {
    return (
        <div className="bg-[#0a0a0a] min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
                        alt="About Hero"
                        fill
                        className="object-cover opacity-30 grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
                </div>
                <div className="container mx-auto px-6 relative z-10 pt-20">
                    <AnimatedSection className="max-w-4xl">
                        <h1 className="text-6xl md:text-9xl font-serif text-white mb-8 leading-none">The Legacy of <br /><span className="text-amber-500 italic">Estate.</span></h1>
                        <p className="text-gray-400 text-xl md:text-2xl font-light max-w-2xl leading-relaxed">
                            We don't just sell properties. We curate environments where life's most meaningful moments unfold.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-32">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <AnimatedSection>
                            <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1628744876497-eb30460be9f6?q=80&w=2070&auto=format&fit=crop"
                                    alt="Modern Architecture"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </AnimatedSection>
                        <div className="space-y-12">
                            <AnimatedSection>
                                <h2 className="text-amber-500 text-xs uppercase tracking-[0.4em] mb-4">Our Mission</h2>
                                <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">Authenticity in <br /> every architectural detail.</h3>
                                <p className="text-gray-400 text-lg font-light leading-relaxed">
                                    Established in 2001, Estate began with a single vision: to bridge the gap between architectural artistry and discerning homeowners. Today, we are proud to be the world's leading boutique consultancy for high-design real estate.
                                </p>
                            </AnimatedSection>

                            <AnimatedSection delay={0.2}>
                                <h2 className="text-amber-500 text-xs uppercase tracking-[0.4em] mb-4">Our Principles</h2>
                                <ul className="space-y-6">
                                    {['Architectural Integrity', 'Unwavering Discretion', 'Curation over Volume', 'Global Market Intelligence'].map((item) => (
                                        <li key={item} className="flex items-center gap-6 border-b border-white/5 pb-6">
                                            <span className="text-amber-500 font-serif text-2xl italic">—</span>
                                            <span className="text-white text-xl font-serif">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section Placeholder */}
            <section className="py-24 bg-[#0d0d0d]">
                <div className="container mx-auto px-6">
                    <AnimatedSection className="text-center mb-20">
                        <h2 className="text- amber-500 text-xs uppercase tracking-[0.4em] mb-4">The Partners</h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white">Expertise Behind Every Transaction</h3>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[1, 2, 3].map((i) => (
                            <AnimatedSection key={i} delay={i * 0.1}>
                                <div className="aspect-[3/4] bg-neutral-900 mb-6 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
                                    <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-white/10 text-8xl font-serif">
                                        P
                                    </div>
                                </div>
                                <h4 className="text-xl font-serif text-white">Managing Partner 0{i}</h4>
                                <p className="text-amber-500 text-[10px] uppercase tracking-widest mt-1">Founding Member</p>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
