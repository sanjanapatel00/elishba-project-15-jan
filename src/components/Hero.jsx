export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen md:h-[600px] bg-gray-900">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://i.postimg.cc/0yMJg515/cdc-VRpj-Dw3Wqq-I-unsplash-1.jpg"
                    alt="Pest Control Service"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 min-h-screen md:h-full flex flex-col justify-center py-12 md:py-0">
                <div className="max-w-2xl text-white mt-8 md:mt-0">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                        Safe & Reliable <br />
                        <span className="text-blue-400">Pest Control</span> Services
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-gray-200 leading-relaxed">
                        Environment-friendly pest control solutions that ensure safety for your family and home in Indore
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                        <a
                            href="/contact"
                            className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md hover:bg-blue-700 
                         font-semibold text-base sm:text-lg text-center transition-colors"
                        >
                            Book Service Now
                        </a>

                        <a
                            href="#services"
                            className="bg-white text-gray-800 px-6 sm:px-8 py-3 sm:py-4 rounded-md hover:bg-gray-100 
                         font-semibold text-base sm:text-lg text-center transition-colors"
                        >
                            Our Services
                        </a>
                    </div>
                </div>
            </div>

            {/* Rating Box */}
            <div className="absolute bottom-4 right-4 md:bottom-0 md:right-0 bg-blue-600 text-white p-4 md:p-6 
                      rounded-lg md:rounded-none max-w-xs shadow-lg md:shadow-none">
                <p className="text-sm md:text-base mb-2 font-semibold">Get Certified Service</p>

                <p className="text-xs md:text-sm mb-3 md:mb-4 line-clamp-2">
                    Safe, environment friendly, and incur no adverse effect on human life
                </p>

                <div className="flex items-center gap-2">
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-lg md:text-xl">★</span>
                        ))}
                    </div>
                    <span className="text-xs md:text-sm whitespace-nowrap">4.9 (21 reviews)</span>
                </div>
            </div>
        </section>
    );
}
