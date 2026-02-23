'use client';

import { properties } from '@/lib/data';
import PropertyCard from '@/components/PropertyCard';
import AnimatedSection from '@/components/AnimatedSection';

export default function FeaturedProperties() {
    const featured = properties.filter(p => p.featured);

    return (
        <section className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
                    <AnimatedSection className="max-w-2xl">
                        <h2 className="text-amber-500 text-sm uppercase tracking-[0.3em] font-medium mb-4">
                            Our Selection
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                            Featured Estates <br /> of Distinction
                        </h3>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <button className="text-white border-b border-amber-500 pb-2 text-xs uppercase tracking-[0.2em] hover:text-amber-500 transition-colors">
                            View All Properties
                        </button>
                    </AnimatedSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {featured.map((property, index) => (
                        <AnimatedSection key={property.id} delay={index * 0.1}>
                            <PropertyCard property={property} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
