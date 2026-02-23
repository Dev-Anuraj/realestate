'use client';

import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

export default function NotFound() {
    return (
        <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center p-6 sm:p-24">
            <div className="text-center">
                <AnimatedSection>
                    <h2 className="text-amber-500 text-sm uppercase tracking-[0.4em] mb-4">Error 404</h2>
                    <h1 className="text-6xl md:text-9xl font-serif text-white mb-8">Lost in <br /> <span className="text-amber-500 italic">Elegance.</span></h1>
                    <p className="text-gray-400 text-lg md:text-xl font-light max-w-lg mx-auto mb-12">
                        The page you are searching for has moved beyond our current horizons.
                        Allow us to guide you back to our curated collection.
                    </p>
                    <div className="flex justify-center">
                        <Link
                            href="/"
                            className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all transform hover:scale-105"
                        >
                            Return Home
                        </Link>
                    </div>
                </AnimatedSection>
            </div>

            {/* Decorative vertical lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
                <div className="absolute left-1/4 h-full w-[1px] bg-white" />
                <div className="absolute right-1/4 h-full w-[1px] bg-white" />
            </div>
        </div>
    );
}
