'use client';

import { HiOutlineHome, HiOutlineSearch, HiOutlineDocumentText, HiOutlineKey } from 'react-icons/hi';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
    {
        icon: <HiOutlineSearch size={32} />,
        title: 'Property Matching',
        description: 'Our proprietary algorithm and expert agents find the perfect home that resonates with your lifestyle and aspirations.'
    },
    {
        icon: <HiOutlineHome size={32} />,
        title: 'Exclusive Access',
        description: 'Direct access to the worlds most prestigious off-market listings and architectural masterpieces before they hit the general market.'
    },
    {
        icon: <HiOutlineDocumentText size={32} />,
        title: 'Legal Advisory',
        description: 'Comprehensive legal and financial guidance for international acquisitions, ensuring a seamless and secure transaction.'
    },
    {
        icon: <HiOutlineKey size={32} />,
        title: 'Concierge Service',
        description: 'Post-purchase support including relocation assistance, interior design curation, and asset management.'
    }
];

export default function ServicesOverview() {
    return (
        <section className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <AnimatedSection>
                        <h2 className="text-amber-500 text-sm uppercase tracking-[0.3em] font-medium mb-4">
                            Our Expertise
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white">
                            Exceptional Services for <br /> Exceptional People
                        </h3>
                    </AnimatedSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <AnimatedSection
                            key={service.title}
                            delay={index * 0.1}
                            className="bg-glass p-10 group hover:border-amber-500/30 transition-all duration-500"
                        >
                            <div className="text-amber-500 mb-8 transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-serif text-white mb-4">{service.title}</h4>
                            <p className="text-gray-400 text-sm font-light leading-relaxed">
                                {service.description}
                            </p>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
