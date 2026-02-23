'use client';

import AnimatedSection from '@/components/AnimatedSection';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

export default function ContactPage() {
    return (
        <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6">
                <header className="mb-20">
                    <AnimatedSection>
                        <h1 className="text-6xl md:text-8xl font-serif text-white mb-8">Get in Touch</h1>
                        <p className="text-gray-400 text-xl max-w-2xl font-light">
                            Whether you're looking to acquire a new residence or list an extraordinary property, our partners are ready to assist.
                        </p>
                    </AnimatedSection>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <AnimatedSection className="space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-full bg-amber-600/10 flex items-center justify-center text-amber-500 shrink-0">
                                    <HiOutlineMail size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white text-lg font-serif mb-2">Email</h4>
                                    <p className="text-gray-400 font-light">concierge@estate-luxury.com</p>
                                    <p className="text-gray-400 font-light">press@estate-luxury.com</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-full bg-amber-600/10 flex items-center justify-center text-amber-500 shrink-0">
                                    <HiOutlinePhone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white text-lg font-serif mb-2">Phone</h4>
                                    <p className="text-gray-400 font-light">+1 (212) 555-0198</p>
                                    <p className="text-gray-400 font-light">+44 20 7946 0101</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-full bg-amber-600/10 flex items-center justify-center text-amber-500 shrink-0">
                                    <HiOutlineLocationMarker size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white text-lg font-serif mb-2">Offices</h4>
                                    <p className="text-gray-400 font-light">725 5th Ave, New York, NY 10022</p>
                                    <p className="text-gray-400 font-light">25 Berkeley Square, London W1J 6HB</p>
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Map Placeholder */}
                        <AnimatedSection delay={0.2} className="aspect-video bg-neutral-900 rounded-2xl relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-white/10 font-serif text-2xl uppercase tracking-widest">Interactive Map Placeholder</p>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Form */}
                    <AnimatedSection delay={0.3}>
                        <div className="bg-glass p-10 md:p-12 rounded-3xl border border-white/5">
                            <h3 className="text-3xl font-serif text-white mb-8">Send a Message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-amber-500 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-amber-600 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-amber-500 ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-amber-600 transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-amber-500 ml-1">Phone (Optional)</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-amber-600 transition-colors"
                                        placeholder="+1 234 567 890"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-amber-500 ml-1">Your Inquiry</label>
                                    <textarea
                                        rows={6}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-amber-600 transition-colors resize-none"
                                        placeholder="Tell us what you are looking for..."
                                    ></textarea>
                                </div>
                                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-xl uppercase tracking-[0.2em] text-xs font-semibold transiton-all duration-300">
                                    Inquire Discreetly
                                </button>
                            </form>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    );
}
