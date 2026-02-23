'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { properties } from '@/lib/data';
import AnimatedSection from '@/components/AnimatedSection';
import { HiOutlineLocationMarker, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { BiBed, BiBath, BiArea } from 'react-icons/bi';

export default function PropertyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const property = properties.find((p) => p.slug === slug);

    if (!property) return notFound();

    return (
        <div className="bg-[#0a0a0a] min-h-screen">
            {/* Hero Gallery */}
            <section className="relative h-[80vh] w-full overflow-hidden">
                <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
                <div className="absolute bottom-12 left-0 w-full z-10">
                    <div className="container mx-auto px-6">
                        <AnimatedSection>
                            <Link href="/properties" className="flex items-center gap-2 text-white/60 hover:text-amber-500 transition-colors text-xs uppercase tracking-[0.2em] mb-6">
                                <HiChevronLeft size={18} /> Back to Portfolio
                            </Link>
                            <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">{property.title}</h1>
                            <div className="flex items-center text-amber-500 text-lg md:text-xl">
                                <HiOutlineLocationMarker className="mr-2" /> {property.location}
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Details Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        {/* Left Column: Description & Features */}
                        <div className="lg:col-span-2 space-y-12">
                            <AnimatedSection>
                                <h2 className="text-3xl font-serif text-white mb-6">Overview</h2>
                                <p className="text-gray-400 text-lg font-light leading-relaxed">
                                    {property.description}
                                </p>
                            </AnimatedSection>

                            <AnimatedSection className="grid grid-cols-3 gap-4 border-y border-white/5 py-10">
                                <div className="text-center">
                                    <BiBed className="mx-auto text-amber-600 mb-2" size={32} />
                                    <span className="block text-white text-xl font-serif">{property.bedrooms}</span>
                                    <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Bedrooms</span>
                                </div>
                                <div className="text-center border-x border-white/5">
                                    <BiBath className="mx-auto text-amber-600 mb-2" size={32} />
                                    <span className="block text-white text-xl font-serif">{property.bathrooms}</span>
                                    <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Bathrooms</span>
                                </div>
                                <div className="text-center">
                                    <BiArea className="mx-auto text-amber-600 mb-2" size={32} />
                                    <span className="block text-white text-xl font-serif">{property.area}</span>
                                    <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Sqft Area</span>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection>
                                <h2 className="text-3xl font-serif text-white mb-8">Amenities</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {['Private Pool', 'Wine Cellar', 'Home Theater', 'Smart Home', 'Garage', 'Fitness Center'].map(item => (
                                        <div key={item} className="flex items-center gap-3 text-gray-400">
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                                            <span className="text-sm font-light tracking-wide">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Right Column: Inquiry Form Card */}
                        <div className="lg:col-span-1">
                            <AnimatedSection className="sticky top-32 bg-glass p-10 border border-white/10 rounded-2xl">
                                <div className="mb-8">
                                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-2 font-medium">Market Value</p>
                                    <p className="text-4xl font-serif text-white">${property.price.toLocaleString()}</p>
                                </div>

                                <form className="space-y-6">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Full Name"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm text-white focus:outline-none focus:border-amber-600 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm text-white focus:outline-none focus:border-amber-600 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <textarea
                                            placeholder="Interested in this property..."
                                            rows={4}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm text-white focus:outline-none focus:border-amber-600 transition-colors resize-none"
                                        ></textarea>
                                    </div>
                                    <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-xl text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-lg shadow-amber-900/40">
                                        Send Inquiry
                                    </button>
                                </form>

                                <div className="mt-8 pt-8 border-t border-white/5 text-center">
                                    <p className="text-gray-500 text-xs font-light leading-relaxed">
                                        By submitting this form, you agree to our privacy policy and terms of service.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
