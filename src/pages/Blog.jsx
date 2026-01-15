import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const blogPosts = [
    {
        id: " pest-control-services-in-indore",
        title: "Complete Guide to Elishba Pest Control Services in Indore (Odourless & Safe)",
        excerpt: "Discover eco-friendly, odourless pest control solutions in Indore with Elishba's safe, herbal treatments.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/64a8f60c-aa21-48c0-b06e-f749f1ec3822/f1bdfe99-fdb3-4cce-8d3e-20cd558379ff.jpg",
        category: "Prevention",
        // author: "Elishba Team",
        // date: "Nov 15, 2025",
        readTime: "5 min read",
        featured: true
    },
    {
        id: "why-we’re-the-most-trusted",
        title: "Elishba Pest Control Services in Indore: Why We’re the Most Trusted in 2026",
        excerpt: "Indore's Top-Rated Pest Control Experts - Elishba Offers Reliable, Effective Solutions for Your Home.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/64a8f60c-aa21-48c0-b06e-f749f1ec3822/fad59e1e-96c3-45e1-8522-8fcc3611be5e.jpg",
        category: "Organic Solutions",
        // author: "Sarah Johnson",
        // date: "Nov 12, 2025",
        readTime: "7 min read",
        featured: true
    },
    {
        id: "homeowners-prefer-elishba-pest-control",
        title: "Why Homeowners Prefer Elishba Pest Control Services in Indore",
        excerpt: "Reliable home pest control services in Indore - Elishba offers family-safe treatments for residential pest problems.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/64a8f60c-aa21-48c0-b06e-f749f1ec3822/3887e431-6fa9-402f-afd1-a338d600aca2.jpg",
        category: "Seasonal Tips",
        // author: "Mike Davis",
        // date: "Nov 10, 2025",
        readTime: "6 min read",
        featured: false
    },
    {
        id: "termites-cockroaches-bed-bugs",
        title: " Elishba Pest Control Services in Indore for Termites, Cockroaches & Bed Bugs",
        excerpt: "Reliable termite, cockroach, and bed bug control services in Indore. Protect your home with Elishba Pest Control.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/716b3678-7d9e-40ed-8ba9-34472acc5614/58138d80-a168-4795-8d62-a12a9570e981.jpg",
        category: "Guides",
        // author: "Emily Brown",
        // date: "Nov 8, 2025",
        readTime: "8 min read",
        featured: false
    },
    {
        id: "affordable-long-lasting-protection",
        title: " Elishba Pest Control Services in Indore: Affordable & Long-Lasting Protection",
        excerpt: "Indore's trusted pest control experts provide budget-friendly services and lasting protection against a variety of pests. Discover our comprehensive solutions.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/716b3678-7d9e-40ed-8ba9-34472acc5614/d4019eb2-16cb-4396-be07-54871cfb6270.jpg",
        category: "Health & Safety",
        // author: "Dr. Priya Sharma",
        // date: "Nov 5, 2025",
        readTime: "6 min read",
        featured: false
    },
    {
        id: "commercial-solutions-by-elishba-pest-control",
        title: "Commercial Solutions by Elishba Pest Control Services in Indore",
        excerpt: "Trusted provider of office pest control, industrial pest management, and corporate pest services in Indore. Elishba Pest Control.",
        image: "https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/716b3678-7d9e-40ed-8ba9-34472acc5614/6d221627-32c8-4000-88c7-0917f968ff4e.jpg",
        category: "Professional Tips",
        // author: "John Smith",
        // date: "Nov 3, 2025",
        readTime: "5 min read",
        featured: false
    }
];

const categories = ["All", "Prevention", "Organic Solutions", "Seasonal Tips", "Guides", "Health & Safety", "Professional Tips"];

export default function Blog() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const navigate = useNavigate();

    const filteredPosts = selectedCategory === "All"
        ? blogPosts
        : blogPosts.filter(post => post.category === selectedCategory);

    const featuredPosts = blogPosts.filter(post => post.featured);
    const regularPosts = filteredPosts.filter(post => !post.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-5 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.3),transparent_50%)]"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-2">
                            Pest Control Blog
                        </h1>
                        <p className="text-xl text-blue-100 mb-5">
                            Expert advice, tips, and insights to keep your home pest-free
                        </p>
                        <div className="max-w-xl mx-auto">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search articles..."
                                    className="w-full px-6 py-4 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-md text-white placeholder-blue-200 focus:outline-none focus:border-white/50 transition-all"
                                />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-all">
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${selectedCategory === category
                                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            {selectedCategory === "All" && featuredPosts.length > 0 && (
                <section className="py-10 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
                            <h2 className="text-3xl font-bold text-gray-900">Featured Articles</h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {featuredPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                                >
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                                                Featured
                                            </span>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <Tag className="w-4 h-4" />
                                                {post.category}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {post.readTime}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {post.excerpt}
                                        </p>

                                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                            <div className="flex items-center gap-3">
                                                {/* <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <User className="w-5 h-5 text-blue-600" />
                                                </div> */}
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{post.author}</p>
                                                    <p className="text-xs text-gray-500">{post.date}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => navigate(`/blog/${post.id}`)}
                                                className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                                            >
                                                Read More
                                                <ArrowRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Regular Posts */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
                        <h2 className="text-3xl font-bold text-gray-900">
                            {selectedCategory === "All" ? "Latest Articles" : selectedCategory}
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {regularPosts.map((post) => (
                            <article
                                key={post.id}
                                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-4">
                                    <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                                        {/* <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {post.date}
                                        </span> */}
                                        {/* <span>•</span> */}
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {post.readTime}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div className="flex items-center gap-2">
                                            {/* <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                <User className="w-4 h-4 text-blue-600" />
                                            </div> */}
                                            <p className="text-sm font-semibold text-gray-700">{post.author}</p>
                                        </div>
                                        <button
                                            onClick={() => navigate(`/blog/${post.id}`)}
                                            className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1"
                                        >
                                            Read
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Stay Updated with Latest Tips
                        </h2>
                        <p className="text-blue-100 text-lg mb-8">
                            Subscribe to our newsletter and get expert pest control advice delivered to your inbox
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 rounded-lg text-white text-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                            />

                            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
