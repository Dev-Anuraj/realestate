'use client';

import { blogPosts } from '@/lib/blog-data';
import BlogCard from '@/components/BlogCard';
import AnimatedSection from '@/components/AnimatedSection';
import Image from 'next/image';
import Link from 'next/link';

export default function BlogPage() {
    const featuredPost = blogPosts[0];
    const otherPosts = blogPosts.slice(1);

    return (
        <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6">
                <header className="mb-20">
                    <AnimatedSection>
                        <h1 className="text-6xl md:text-8xl font-serif text-white mb-8">Journal</h1>
                        <p className="text-gray-400 text-xl max-w-2xl font-light">
                            Insights into the global luxury market, architectural trends, and exclusive lifestyle curation.
                        </p>
                    </AnimatedSection>
                </header>

                {/* Featured Post */}
                <AnimatedSection className="mb-24">
                    <Link href={`/blog/${featuredPost.slug}`} className="group relative block aspect-[21/9] overflow-hidden bg-neutral-900 rounded-3xl">
                        <Image
                            src={featuredPost.image}
                            alt={featuredPost.title}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        <div className="absolute bottom-10 left-10 p-4 md:p-8 max-w-3xl">
                            <span className="bg-amber-600 text-white text-[10px] uppercase tracking-[0.3em] px-4 py-1 mb-4 inline-block">Featured Insight</span>
                            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 group-hover:text-amber-500 transition-colors">
                                {featuredPost.title}
                            </h2>
                            <p className="text-gray-300 hidden md:block line-clamp-2 max-w-xl font-light mb-6">
                                {featuredPost.content}
                            </p>
                            <span className="text-white border-b border-amber-500 pb-2 text-[10px] uppercase tracking-widest">Read Article —</span>
                        </div>
                    </Link>
                </AnimatedSection>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
                    {otherPosts.map((post, index) => (
                        <AnimatedSection key={post.id} delay={index * 0.1}>
                            <BlogCard post={post} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
}
