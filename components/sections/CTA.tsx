'use client';

import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

export default function CTA() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Background with parallax effect simulation */}
            <div className="absolute inset-0 z-0 scale-110">
                <Image
                    src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Architecture"
                    fill
                    className="object-cover opacity-30 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <AnimatedSection>
                        <h2 className="text-5xl md:text-7xl font-serif text-white mb-10 leading-tight">
                            Ready to find your <br /> <span className="text-amber-500 italic font-light">Perfect Sanctuary?</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                            Schedule a private consultation with our senior partners and explore properties
                            that never reach the public eye.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <button className="bg-amber-600 hover:bg-amber-700 text-white px-12 py-5 rounded-full text-sm uppercase tracking-[0.2em] font-medium transition-all shadow-xl shadow-amber-900/20">
                                Book a Consultation
                            </button>
                            <button className="bg-transparent border border-white/20 hover:border-white text-white px-12 py-5 rounded-full text-sm uppercase tracking-[0.2em] font-medium transition-all">
                                Download Portfolio
                            </button>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
