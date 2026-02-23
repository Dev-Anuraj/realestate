'use client';

import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';
import { HiOutlineLightBulb, HiOutlineStar, HiOutlineHeart, HiOutlineShieldCheck } from 'react-icons/hi';

const excellencePoints = [
    {
        icon: <HiOutlineStar size={32} />,
        title: 'Unrivaled Portfolios',
        content: 'Our collection includes only the most exceptional properties, often unpublished and exclusive to our clients.'
    },
    {
        icon: <HiOutlineLightBulb size={32} />,
        title: 'Architectural Intelligence',
        content: 'We provide deep insights into building integrity, historical value, and potential for future appreciation.'
    },
    {
        icon: <HiOutlineShieldCheck size={32} />,
        title: 'Total Discretion',
        content: 'Privacy is our highest priority. We handle all transactions with the utmost confidentiality and security.'
    },
    {
        icon: <HiOutlineHeart size={32} />,
        title: 'Life-Centric Design',
        content: 'We match homes based not just on blueprints, but on how they will enhance your specific way of living.'
    }
];

export default function ServicesPage() {
    return (
        <div className="bg-[#0a0a0a] min-h-screen">
            {/* Hero */}
            <section className="relative h-[60vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=2070&auto=format&fit=crop"
                        alt="Services Background"
                        fill
                        className="object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
                </div>
                <div className="container mx-auto px-6 relative z-10 pt-20">
                    <AnimatedSection>
                        <h1 className="text-6xl md:text-8xl font-serif text-white mb-6">Our Services</h1>
                        <p className="text-gray-400 text-xl max-w-2xl font-light">
                            Transcending traditional real estate. We offer a comprehensive suite of bespoke services designed for the global elite.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <AnimatedSection>
                            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">A Bespoke Approach <br /> to Luxury Acquisition</h2>
                            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                                <p>
                                    At Estate, we believe that true luxury is personal. Our services are curated to the unique needs of each client, whether you are acquiring a secondary residence or expanding your global portfolio.
                                </p>
                                <p>
                                    Our multi-disciplinary team combines market data with cultural intuition to guide you through every stage of the ownership journey.
                                </p>
                            </div>
                        </AnimatedSection>
                        <AnimatedSection className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {excellencePoints.map((point) => (
                                <div key={point.title} className="bg-glass p-8 rounded-2xl">
                                    <div className="text-amber-500 mb-6">{point.icon}</div>
                                    <h4 className="text-xl font-serif text-white mb-4">{point.title}</h4>
                                    <p className="text-gray-400 text-sm font-light leading-relaxed">{point.content}</p>
                                </div>
                            ))}
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Process Timeline */}
            <section className="py-32">
                <div className="container mx-auto px-6">
                    <AnimatedSection className="text-center mb-20">
                        <h2 className="text-amber-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 italic">The Journey</h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white">Our Signature Process</h3>
                    </AnimatedSection>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {[
                            { step: '01', title: 'Curated Selection', desc: 'A deeply personal consultation to define your architectural and lifestyle requirements.' },
                            { step: '02', title: 'Private Viewings', desc: 'Exclusive access to residences, including private logistics and architectural walkthroughs.' },
                            { step: '03', title: 'Expert Negotiation', desc: 'Strategic mediation led by our senior partners to ensure optimal value and timing.' },
                            { step: '04', title: 'Seamless Transition', desc: 'Comprehensive post-sale support from legal finalization to relocation concierge.' }
                        ].map((item, index) => (
                            <AnimatedSection key={item.step} delay={index * 0.1} className="flex gap-8 md:gap-16 items-start group">
                                <span className="text-4xl md:text-6xl font-serif text-white/10 group-hover:text-amber-600/30 transition-colors duration-500">
                                    {item.step}
                                </span>
                                <div className="pt-2 md:pt-4 border-l border-white/5 pl-8 md:pl-16">
                                    <h4 className="text-2xl font-serif text-white mb-3">{item.title}</h4>
                                    <p className="text-gray-400 font-light max-w-xl">{item.desc}</p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
