import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <div className="bg-blue-600 text-white py-2">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-between items-center text-sm">
                        <div className="flex items-center gap-4">
                            <a href="tel:9893071016" className="flex items-center gap-1 hover:text-blue-200">
                                <Phone size={14} />
                                <span>9893071016</span>
                            </a>

                            <a
                                href="mailto:elishbapc1968@gmail.com"
                                className="hidden sm:flex items-center gap-1 hover:text-blue-200"
                            >
                                <Mail size={14} />
                                <span>elishbapc1968@gmail.com</span>
                            </a>
                        </div>

                        <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>Indore & Nearby Areas</span>
                        </div>
                    </div>
                </div>
            </div>

            <header className="bg-white shadow-md sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center py-1.5 px-0 ">
                        <Link to="/" className="flex items-center gap-3 -pr-5">
                            <img
                                src="/elishbalogo.png"
                                alt="Elishba Pest Control"
                                className="h-14 w-50 object-contain"
                            />
                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</Link>
                            <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Services</Link>
                            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</Link>
                            <Link to="/reviews" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Reviews</Link>
                            <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</Link>
                            <Link to="/blog" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Blog</Link>
                        </nav>

                        <div className="hidden md:block">
                            <Link
                                to="/quote"
                                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium transition-colors"
                            >
                                Get A Quote
                            </Link>
                        </div>

                        <button
                            className="md:hidden text-gray-700"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {isMenuOpen && (
                        <nav className="md:hidden py-4 border-t">
                            <div className="flex flex-col gap-4">
                                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
                                <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsMenuOpen(false)}>Services</Link>
                                <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsMenuOpen(false)}>About</Link>
                                <Link to="/reviews" className="text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsMenuOpen(false)}>Reviews</Link>
                                <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                                <Link
                                    to="/quote"
                                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium text-center"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Get A Quote
                                </Link>
                            </div>
                        </nav>
                    )}
                </div>
            </header>
        </>
    )
}
