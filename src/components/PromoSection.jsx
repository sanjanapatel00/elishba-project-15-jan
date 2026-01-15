export default function PromoSection() {
    return (
        <section className="py-8 sm:py-12 md:py-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">

                    {/* Termite Control Card */}
                    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-xl hover:shadow-2xl transition-shadow border border-blue-100">
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                            <div className="w-20 h-20 sm:w-22 sm:h-22 bg-gradient-to-br flex items-center justify-center flex-shrink-0 sm:-mt-1">
                                <img
                                    src="/Elishba logo half.jpg"
                                    alt="Termite Control"
                                    className="w-16 h-16 sm:w-18 sm:h-18 object-contain"
                                />
                            </div>

                            <div className="flex-1 w-full">
                                <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                                    Termite Control
                                </h3>

                                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                                    Professional termite inspection and treatment services
                                </p>

                                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3 sm:mb-4">
                                    Starting ₹999
                                </div>

                                <a
                                    href="/contact"
                                    className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold shadow-lg hover:shadow-xl transition-all text-sm sm:text-base"
                                >
                                    Book Now
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Call Us Section */}
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4 sm:p-6 h-50 md:p-8  rounded-xl shadow-xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>

                        <div className="relative">
                            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">CALL US ANYTIME AT</h3>

                            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                                    <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>

                                <a
                                    href="tel:9893071016"
                                    className="text-2xl sm:text-3xl md:text-4xl font-bold hover:text-blue-400 transition-colors text-center sm:text-left"
                                >
                                   9893071016
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
