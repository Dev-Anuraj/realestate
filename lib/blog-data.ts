export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    content: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    image: string;
    createdAt: string;
    category: string;
    readTime: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'future-of-luxury-real-estate-2026',
        title: 'The Future of Luxury Real Estate in 2026',
        content: 'As we move further into the decade, the concept of luxury is shifting from pure decadence to sustainability, integrated technology, and wellness-centric design...',
        author: {
            name: 'Alexander Sterling',
            role: 'Chief Editor',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
        createdAt: '2026-01-15',
        category: 'Market Trends',
        readTime: '5 min read'
    },
    {
        id: '2',
        slug: 'top-10-interior-design-trends',
        title: 'Top 10 Interior Design Trends for High-End Homes',
        content: 'From quiet luxury to maximalist textures, discover what the worlds leading designers are bringing into the most exclusive residences this year...',
        author: {
            name: 'Elena Rossi',
            role: 'Interior Designer',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
        createdAt: '2026-02-02',
        category: 'Design',
        readTime: '8 min read'
    },
    {
        id: '3',
        slug: 'investing-in-coastal-properties',
        title: 'Why Investing in Coastal Properties Still Makes Sense',
        content: 'Despite changing climates, the allure of the ocean remains the strongest driver in the luxury market. Here is how to pick the right waterfront investment...',
        author: {
            name: 'Marcus Thorne',
            role: 'Investment Specialist',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
        createdAt: '2026-02-10',
        category: 'Investment',
        readTime: '6 min read'
    },
    {
        id: '4',
        slug: 'smart-home-tech-must-haves',
        title: 'Smart Home Technology: The 2026 Must-Haves',
        content: 'Gone are the days of simple voice control. Today luxury home automation means AI-driven climate control, biometric security, and invisible tech...',
        author: {
            name: 'Sarah Chen',
            role: 'Tech Consultant',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2070&auto=format&fit=crop',
        createdAt: '2026-02-18',
        category: 'Technology',
        readTime: '4 min read'
    }
];
