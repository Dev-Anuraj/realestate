import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/lib/data';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { BiBed, BiBath, BiArea } from 'react-icons/bi';

interface PropertyCardProps {
    property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    return (
        <Link href={`/properties/${property.slug}`} className="group block h-full">
            <div className="relative overflow-hidden aspect-[4/5] bg-neutral-900">
                <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute top-4 left-4">
                    <span className="bg-amber-600 text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                        {property.type}
                    </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="w-full bg-white text-black py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-amber-600 hover:text-white transition-colors">
                        View Details
                    </button>
                </div>
            </div>
            <div className="mt-6 space-y-3">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-serif text-white group-hover:text-amber-500 transition-colors">
                        {property.title}
                    </h3>
                    <p className="text-amber-500 font-medium tracking-tighter">
                        ${property.price.toLocaleString()}
                    </p>
                </div>
                <p className="flex items-center text-gray-400 text-sm">
                    <HiOutlineLocationMarker className="mr-2 text-amber-600" /> {property.location}
                </p>
                <div className="flex items-center space-x-6 pt-2 border-t border-white/5">
                    <div className="flex items-center text-gray-400 text-xs">
                        <BiBed className="mr-2 text-amber-600 text-lg" /> {property.bedrooms} Beds
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                        <BiBath className="mr-2 text-amber-600 text-lg" /> {property.bathrooms} Baths
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                        <BiArea className="mr-2 text-amber-600 text-lg" /> {property.area} sqft
                    </div>
                </div>
            </div>
        </Link>
    );
}
