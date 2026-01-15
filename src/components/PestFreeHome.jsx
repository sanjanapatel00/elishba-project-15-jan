export default function PestFreeHome() {
    return (
        <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* Left Content */}
                    <div className="order-2 lg:order-1">
                        <div className="mb-6">
                            {/* <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                #1 Pest Control Service
                            </span> */}
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
                                Enjoy Your Home <br />
                                Totally{' '}
                                <span className="text-blue-600 relative">
                                    Pest-Free
                                    <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                                        <path d="M2 10C60 2 140 2 198 10" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                </span>
                            </h2>
                            <p className="text-gray-600 text-lg mb-8">
                                Professional pest control services with guaranteed results. Safe for your family and pets.
                            </p>
                        </div>

                        {/* Benefits */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                                <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Get Immediate Help From Experts</h3>
                                    <p className="text-gray-600 text-sm">24/7 emergency service available</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                                <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">100% Safe For Family & Pets</h3>
                                    <p className="text-gray-600 text-sm">Eco-friendly certified products</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                                <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Environment Friendly Solutions</h3>
                                    <p className="text-gray-600 text-sm">Green pest control methods</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                                <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Affordable & Effective Treatment</h3>
                                    <p className="text-gray-600 text-sm">Best prices guaranteed</p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 gap-2"
                            >
                                Contact Us Now
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                            <a
                                href="tel:+919893071016"
                                className="inline-flex items-center justify-center bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-all gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                Call Now
                            </a>
                        </div>
                    </div>

                    {/* Right Images */}
                    <div className="order-1 lg:order-2 relative">
                        <div className="relative">
                            {/* Main Image */}
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/4.png"
                                    alt="Happy Family in Pest-Free Home"
                                    className="w-full h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent"></div>
                            </div>

                            {/* Floating Card 1 - Expert Badge */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl border-2 border-blue-100 max-w-[200px]">
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-blue-600">15+</p>
                                        <p className="text-sm text-gray-600 font-semibold">Years Experience</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card 2 - Customer Badge */}
                            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-600 to-blue-700 p-5 rounded-2xl shadow-2xl max-w-[180px]">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-white mb-1">5000+</p>
                                    <p className="text-sm text-blue-100 font-semibold">Happy Customers</p>
                                    <div className="flex justify-center gap-1 mt-2">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-30 -z-10"></div>
        </section>
    );
}
