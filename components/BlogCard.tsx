import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/blog-data';

interface BlogCardProps {
    post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
    return (
        <Link href={`/blog/${post.slug}`} className="group block">
            <div className="relative aspect-video overflow-hidden bg-neutral-900 mb-6">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                    <span className="bg-black/50 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-3 py-1 border border-white/20">
                        {post.category}
                    </span>
                </div>
            </div>
            <div className="space-y-3">
                <p className="text-amber-600 text-[10px] uppercase tracking-[0.2em] font-medium">
                    {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                <h3 className="text-2xl font-serif text-white group-hover:text-amber-500 transition-colors leading-snug">
                    {post.title}
                </h3>
                <p className="text-gray-400 line-clamp-2 text-sm leading-relaxed">
                    {post.content}
                </p>
                <div className="pt-4 flex items-center justify-between text-[11px] uppercase tracking-widest text-amber-500 font-medium">
                    <span>Read More —</span>
                    <span className="text-gray-500">{post.readTime}</span>
                </div>
            </div>
        </Link>
    );
}
