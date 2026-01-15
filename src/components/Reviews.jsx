const reviews = [
    {
        name: 'Rajesh Sharma',
        rating: 5,
        text: 'Excellent service! They completely eliminated the termite problem in my home. Very professional and efficient team.',
    },
    {
        name: 'Priya Patel',
        rating: 5,
        text: 'Quick response and effective treatment. The cockroach problem was solved in just one visit. Highly recommend!',
    },
    {
        name: 'Amit Verma',
        rating: 5,
        text: 'Safe and eco-friendly methods. I appreciate their concern for family safety. Great service at reasonable prices.',
    },
];

export default function Reviews() {
    return (
        <section id="reviews" className="py-16 bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
                        Customer Reviews
                    </h2>
                    <p className="text-gray-600 text-lg">What Our Customers Say About Us</p>
                </div>

                {/* Review Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 border border-blue-100"
                        >
                            {/* Rating Stars */}
                            <div className="flex mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">★</span>
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-600 mb-6 italic leading-relaxed">
                                "{review.text}"
                            </p>

                            {/* Reviewer Info */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                                    <p className="text-sm text-gray-500">Verified Customer</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                {/* <div className="text-center">
          <a
            href="https://www.google.com/search?q=elishba+pest+control"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-gray-900 to-gray-800 text-white px-8 py-3 rounded-lg hover:from-gray-800 hover:to-gray-700 font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            VIEW MORE REVIEWS
          </a>
        </div> */}

            </div>
        </section>
    );
}
