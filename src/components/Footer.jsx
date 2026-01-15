import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-12">

                    {/* Brand Section */}
                    <div>
                        <Link to="/" className="flex items-center gap-3 -mt-3">
                            <img
                                src="/Elishba_logo-removebg-preview.png"
                                alt="Elishba Pest Control"
                                className="h-20 w-36 object-contain"
                            />
                        </Link>

                        <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                            Safe, environment friendly pest control services.
                            Protecting homes and businesses in Indore since 1968.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-3">
                            <a
                                href="https://www.facebook.com/profile.php?id=61584112102879"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
                            >
                                <Facebook size={16} />
                            </a>

                            <a
                                href="https://www.instagram.com/elishbapc?igsh=MXdneWIyam4zaGhpaw=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
                            >
                                <Instagram size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-blue-400">Home</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-blue-400">About</Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-gray-400 hover:text-blue-400">Services</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-blue-400">Contact</Link>
                            </li>
                            {/* <li>
                                <Link to="/blog" className="text-gray-400 hover:text-blue-400">Blog</Link>
                            </li> */}
                        </ul>
                    </div>

                    {/* Service Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400">Termite Control</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400">Rodent Control</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400">Cockroach Control</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400">Bed Bug Treatment</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400">Mosquito Control</Link></li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Us</h4>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href="tel:9893071016" className="flex items-start gap-2 text-gray-400 hover:text-blue-400">
                                    <Phone size={16} className="mt-1" />
                                    <span> +919893071016</span>
                                </a>
                            </li>

                            <li>
                                <a href="mailto:elishbapc1968@gmail.com" className="flex items-start gap-2 text-gray-400 hover:text-blue-400 break-all">
                                    <Mail size={16} className="mt-1" />
                                    <span>elishbapc1968@gmail.com</span>
                                </a>
                            </li>

                            <li className="flex items-start gap-2 text-gray-400">
                                <MapPin size={16} className="mt-1" />
                                <span>Indore & Nearby Areas, Madhya Pradesh</span>
                            </li>
                        </ul>

                        {/* <div className="mt-4">
                            <a
                                href="https://www.elishbapc.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300 text-sm"
                            >
                                www.elishbapc.com
                            </a>
                        </div> */}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-4 sm:pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-400 px-4 sm:px-6 md:px-0">
                        <p className="text-center md:text-left">
                            © 2024 Elishba Pest Control Pvt. Ltd. All rights reserved.
                        </p>

                        <p className="text-center md:text-right pb-1 sm:pb-0 md:pr-12">
                            Made with ❤ By UDM Techno
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    );
}
