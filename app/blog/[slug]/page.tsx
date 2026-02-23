'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import AnimatedSection from '@/components/AnimatedSection';
import { HiChevronLeft } from 'react-icons/hi';

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) return notFound();

    return (
        <div className="bg-[#0a0a0a] min-h-screen">
            {/* Hero */}
            <section className="relative h-[70vh] w-full pt-20">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
                </div>

                <div className="container mx-auto px-6 h-full flex flex-col justify-end pb-20 relative z-10">
                    <AnimatedSection>
                        <Link href="/blog" className="flex items-center gap-2 text-white/60 hover:text-amber-500 transition-colors text-xs uppercase tracking-[0.2em] mb-8">
                            <HiChevronLeft size={18} /> Journal Index
                        </Link>
                        <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium mb-4 block italic">{post.category}</span>
                        <h1 className="text-5xl md:text-7xl font-serif text-white max-w-5xl leading-tight">{post.title}</h1>
                    </AnimatedSection>
                </div>
            </section>

            {/* Content */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Meta */}
                        <div className="lg:col-span-3">
                            <AnimatedSection className="sticky top-32 space-y-12">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center text-white/20 text-xl font-serif">
                                        {post.author.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-white text-sm font-medium">{post.author.name}</h4>
                                        <p className="text-gray-500 text-[10px] uppercase tracking-widest">{post.author.role}</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2 font-medium">Published</p>
                                        <p className="text-white font-serif">{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2 font-medium">Reading Time</p>
                                        <p className="text-white font-serif">{post.readTime}</p>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/5 space-y-4">
                                    <p className="text-gray-500 text-[10px] uppercase tracking-widest font-medium">Share —</p>
                                    <div className="flex gap-4 text-white hover:text-amber-500 cursor-pointer text-xs uppercase tracking-widest">
                                        <span>LI</span> <span>TW</span> <span>FB</span>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Body */}
                        <div className="lg:col-span-8 lg:col-start-5">
                            <AnimatedSection className="prose prose-invert prose-lg max-w-none">
                                <div className="text-gray-300 font-light leading-relaxed space-y-8 text-xl">
                                    <p className="first-letter:text-7xl first-letter:font-serif first-letter:text-amber-500 first-letter:float-left first-letter:mr-4 first-letter:mt-2">
                                        {post.content}
                                    </p>
                                    <p>
                                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                    </p>
                                    <blockquote className="border-l-2 border-amber-600 pl-8 py-4 my-12">
                                        <p className="text-white text-3xl font-serif italic italic leading-snug">
                                            "True luxury is not about abundance, but about the quality of the space and the silence it provides."
                                        </p>
                                    </blockquote>
                                    <p>
                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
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
