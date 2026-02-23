import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="text-3xl font-serif font-bold tracking-tighter mb-6 block">
                        ESTATE<span className="text-amber-500">.</span>
                    </Link>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        Redefining luxury living with the world's most exclusive properties. Exceptional service for exceptional people.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                            <FaFacebookF size={16} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                            <FaInstagram size={16} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                            <FaTwitter size={16} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                            <FaLinkedinIn size={16} />
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 uppercase tracking-widest text-amber-500">Quick Links</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link href="/properties" className="hover:text-white transition-colors">Properties</Link></li>
                        <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
                        <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 uppercase tracking-widest text-amber-500">Discover</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 uppercase tracking-widest text-amber-500">Newsletter</h4>
                    <p className="text-gray-400 mb-6">Subscribe for the latest property releases and market insights.</p>
                    <form className="relative">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-amber-500"
                        />
                        <button className="absolute right-2 top-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-1 rounded-full text-xs uppercase tracking-widest transition-all">
                            Join
                        </button>
                    </form>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
                <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Estate Luxury Real Estate. All rights reserved.</p>
            </div>
        </footer>
    );
}
