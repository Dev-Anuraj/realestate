'use client';

import { useState } from 'react';
import { properties } from '@/lib/data';
import PropertyCard from '@/components/PropertyCard';
import AnimatedSection from '@/components/AnimatedSection';
import { HiOutlineAdjustments } from 'react-icons/hi';

const categories = ['All', 'Villa', 'Penthouse', 'Apartment', 'Mansion'];

export default function PropertiesPage() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProperties = activeCategory === 'All'
        ? properties
        : properties.filter(p => p.type === activeCategory);

    return (
        <div className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen">
            <div className="container mx-auto px-6">
                <header className="mb-16">
                    <AnimatedSection>
                        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Our Portfolio</h1>
                        <p className="text-gray-400 text-lg max-w-2xl font-light">
                            Explore our curated selection of the finest real estate available across the globe.
                            Each property is chosen for its architectural integrity and exceptional location.
                        </p>
                    </AnimatedSection>
                </header>

                {/* Filter Bar */}
                <AnimatedSection delay={0.2} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 py-8 border-y border-white/10">
                    <div className="flex flex-wrap gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${activeCategory === cat
                                        ? 'bg-amber-600 text-white'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <button className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs uppercase tracking-widest">
                        <HiOutlineAdjustments size={18} /> Price: High to Low
                    </button>
                </AnimatedSection>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredProperties.length > 0 ? (
                        filteredProperties.map((property, index) => (
                            <AnimatedSection key={property.id} delay={index * 0.1}>
                                <PropertyCard property={property} />
                            </AnimatedSection>
                        ))
                    ) : (
                        <div className="col-span-full py-32 text-center">
                            <p className="text-gray-500 text-xl font-serif">No properties found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
