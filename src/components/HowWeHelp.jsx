import { Home, Building2, Shield, CheckCircle, Phone, Award } from 'lucide-react';

const homeServices = [
    {
        icon: Home,
        title: 'Residential Pest Control',
        description: 'Complete protection for your home against all types of pests with safe treatments',
        image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        icon: Shield,
        title: 'Termite Treatment',
        description: 'Specialized termite inspection and treatment to protect your property',
        image: 'https://images.pexels.com/photos/271679/pexels-photo-271679.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        icon: CheckCircle,
        title: 'Regular Maintenance',
        description: 'Scheduled visits to ensure your home remains pest-free year-round',
        image: 'https://images.pexels.com/photos/4107270/pexels-photo-4107270.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
];

const businessServices = [
    {
        icon: Building2,
        title: 'Commercial Pest Management',
        description: 'Professional pest control solutions for offices, shops, and businesses',
        image: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        icon: Award,
        title: 'Certified & Licensed',
        description: 'All services performed by certified professionals with proper licensing',
        image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        icon: Phone,
        title: '24/7 Emergency Service',
        description: 'Round-the-clock availability for urgent pest control requirements',
        image: 'https://images.pexels.com/photos/207601/pexels-photo-207601.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
];

export default function HowWeHelp() {
    return (
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
                        How Can We Help?
                    </h2>
                    <p className="text-gray-600 text-lg">We Provide A Wide Variety Of Pest Control Solutions</p>
                </div>

                {/* Two Column Services */}
                <div className="grid md:grid-cols-2 gap-12 mb-16">

                    {/* Home Services */}
                    <div className="bg-white p-8 rounded-xl shadow-xl border border-blue-100 animate-slide-in-left">
                        <h3
                            className="text-2xl font-bold text-gray-800 mb-8 pb-4 border-b-2"
                            style={{ borderImage: 'linear-gradient(to right, rgb(59, 130, 246), rgb(29, 78, 216)) 1' }}
                        >
                            FOR YOUR HOME
                        </h3>

                        <div className="space-y-6">
                            {homeServices.map((service, index) => (
                                <div
                                    key={index}
                                    className="relative group overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${service.image})` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-800/90 group-hover:from-blue-900/90 group-hover:to-blue-800/85 transition-all duration-300"></div>
                                    </div>

                                    <div className="relative flex gap-4 p-6">
                                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            <service.icon className="text-white" size={28} />
                                        </div>

                                        <div className="text-white">
                                            <h4 className="font-bold text-lg mb-2">{service.title}</h4>
                                            <p className="text-blue-100 text-sm leading-relaxed">{service.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Business Services */}
                    <div className="bg-white p-8 rounded-xl shadow-xl border border-blue-100 animate-slide-in-right">
                        <h3
                            className="text-2xl font-bold text-gray-800 mb-8 pb-4 border-b-2"
                            style={{ borderImage: 'linear-gradient(to right, rgb(59, 130, 246), rgb(29, 78, 216)) 1' }}
                        >
                            FOR YOUR BUSINESS
                        </h3>

                        <div className="space-y-6">
                            {businessServices.map((service, index) => (
                                <div
                                    key={index}
                                    className="relative group overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${service.image})` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-800/90 group-hover:from-blue-900/90 group-hover:to-blue-800/85 transition-all duration-300"></div>
                                    </div>

                                    <div className="relative flex gap-4 p-6">
                                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            <service.icon className="text-white" size={28} />
                                        </div>

                                        <div className="text-white">
                                            <h4 className="font-bold text-lg mb-2">{service.title}</h4>
                                            <p className="text-blue-100 text-sm leading-relaxed">{service.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-8 px-6 rounded-xl shadow-xl flex flex-wrap justify-between items-center gap-6 relative overflow-hidden animate-fade-in hover:shadow-2xl transition-shadow">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>

                    <div className="relative">
                        <h3 className="text-2xl font-bold mb-2">REQUEST FREE PEST INSPECTION</h3>
                        <p className="text-gray-300">Call us today for a free inspection and quote</p>
                    </div>

                    <div className="flex items-center gap-6 relative">
                        <a
                            href="/contact"
                            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-blue-800 font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                        >
                            BOOK NOW
                        </a>

                        <div className="text-right">
                            <p className="text-sm text-gray-300">or Call Us At</p>
                            <p className="text-2xl font-bold">9893071016</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
