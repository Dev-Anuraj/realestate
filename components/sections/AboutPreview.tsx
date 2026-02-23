'use client';

import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

export default function AboutPreview() {
    return (
        <section className="py-24 bg-[#0d0d0d] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative aspect-square">
                        <AnimatedSection className="h-full">
                            <div className="relative h-full w-full overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
                                    alt="Luxury Interior"
                                    fill
                                    className="object-cover scale-110"
                                />
                            </div>
                            {/* Floating accent box */}
                            <div className="absolute -bottom-10 -right-10 bg-amber-600 p-12 hidden md:block">
                                <span className="text-5xl font-serif text-white block mb-2">25+</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] text-white/80">Years of Luxury Expertise</span>
                            </div>
                        </AnimatedSection>
                    </div>

                    <div className="space-y-8">
                        <AnimatedSection>
                            <h2 className="text-amber-500 text-sm uppercase tracking-[0.3em] font-medium mb-4">
                                Our Story
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
                                Redefining the Standard <br /> of Premium Real Estate
                            </h3>
                            <p className="text-gray-400 font-light leading-relaxed text-lg">
                                For over two decades, Estate has been the definitive guide for discerning buyers seeking the extraordinary. Our philosophy is simple: we don't just sell properties; we curate lifestyles.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <p className="text-gray-400 font-light leading-relaxed mb-10">
                                Our global network provides exclusive access to off-market listings and architectural rare gems that embody sophistication and timeless elegance.
                            </p>
                            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                                <div>
                                    <span className="text-2xl font-serif text-white block mb-1">1.2B+</span>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Sales Volume</span>
                                </div>
                                <div>
                                    <span className="text-2xl font-serif text-white block mb-1">450+</span>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Exclusive Estates</span>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <button className="bg-transparent border border-white/20 hover:border-amber-500 text-white px-10 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all duration-300 group">
                                Discover More <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-2">→</span>
                            </button>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
}
