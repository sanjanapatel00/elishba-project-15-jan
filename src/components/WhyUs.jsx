export default function WhyUs() {
    return (
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Image */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl transform rotate-3 opacity-20"></div>

                        <img
                            src="/New Elsiba Pest Control with Beetle (2).png"
                            alt="Professional Team"
                            className="rounded-xl shadow-2xl w-full h-auto relative z-10 border-4 border-white"
                        />
                    </div>

                    {/* Right Content */}
                    <div>
                        <h2 className="text-4xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                                WHY ELISHBA
                            </span>
                            <br />
                            <span className="text-gray-800">PEST CONTROL?</span>
                        </h2>

                        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                            With years of experience serving Indore and nearby areas, we provide safe, environment-friendly
                            pest control solutions. Our certified professionals ensure no adverse effects on human life
                            while delivering exceptional results.
                        </p>

                        <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                            We use advanced techniques and eco-friendly products to protect your home and family from all
                            types of pests. Our commitment to quality and customer satisfaction has earned us a 4.9-star
                            rating.
                        </p>

                        {/* Emergency Contact Box */}
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-xl inline-block shadow-xl relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>

                            <div className="flex items-center gap-4 relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>

                                <div>
                                    <p className="text-sm mb-1">Emergency Service</p>
                                    <p className="text-2xl font-bold">9893071016</p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
