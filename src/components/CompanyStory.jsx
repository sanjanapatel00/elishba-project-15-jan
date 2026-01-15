export default function CompanyStory() {
    return (
        <section id="about" className="py-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                                COMPANY STORY
                            </span>
                            <br />
                            <span className="text-gray-800">& EXPERIENCE</span>
                        </h2>

                        <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                            Elishba Pest Control Pvt. Ltd. has been serving Indore and nearby areas with dedication and
                            expertise. Under the leadership of Thomson Kuriakose, we have built a reputation for providing
                            safe, effective, and environment-friendly pest control solutions.
                        </p>

                        <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                            Our mission is simple: to protect homes and businesses from pests while ensuring complete safety
                            for families, pets, and the environment. We use advanced techniques and certified products that
                            deliver results without compromising on health and safety.
                        </p>

                        <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                            With a 4.9-star rating from 21 satisfied customers, we continue to set the standard for
                            professional pest control services in the region.
                        </p>

                        {/* <a
              href="tel:9893071016"
              className="inline-block bg-gradient-to-r from-gray-900 to-gray-800 text-white px-8 py-3 
                         rounded-lg hover:from-gray-800 hover:to-gray-700 font-semibold shadow-lg 
                         hover:shadow-xl transition-all"
            >
              LEARN MORE
            </a> */}
                    </div>

                    {/* <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl transform -rotate-3 opacity-20"></div>

                        <img
                            src="public/New Elsiba Pest Control with Beetle.png"
                            alt="Pest Control Professional"
                            className="rounded-xl shadow-2xl w-full h-auto relative z-10 border-4 border-white"
                        />

                        <div className="absolute bottom-8 left-8 right-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl max-w-xs shadow-xl z-20">
                            <p className="text-lg font-bold mb-2">4.9 Star Rating</p>
                            <p className="text-sm">
                                "We take pride in our excellent customer service and effective pest control solutions."
                            </p>
                            <p className="mt-3 font-semibold">- Thomson Kuriakose</p>
                        </div>
                    </div> */}



                    <div className="relative w-full">
                        {/* Background decoration */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl transform -rotate-3 opacity-20"></div>

                        {/* Image */}
                        <img
                            src="/New Elsiba Pest Control with Beetle.png"
                            alt="Pest Control Professional"
                            className="rounded-xl shadow-2xl w-full h-auto relative z-10 border-2 sm:border-4 border-white"
                        />

                        {/* Testimonial card */}
                        <div className="absolute bottom-2 left-4 right-4 sm:bottom-2 sm:left-6 sm:right-6 md:bottom-2 md:left-8 md:right-auto md:max-w-xs lg:max-w-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white p-2 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-xl z-20">
                            <p className="text-base sm:text-lg font-bold mb-1 sm:mb-2">4.9 Star Rating</p>
                            <p className="text-xs sm:text-sm leading-relaxed">
                                "We take pride in our excellent customer service and effective pest control solutions."
                            </p>
                            <p className="mt-2 sm:mt-3 font-semibold text-xs sm:text-sm">- Thomson Kuriakose</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
