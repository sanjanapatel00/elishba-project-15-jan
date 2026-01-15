import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppFloat() {
    const [isHovered, setIsHovered] = useState(false);

    // Your WhatsApp number (replace with actual number from website)
    // Format: country code + number (no + sign, no spaces, no dashes)
    const whatsappNumber = '+919893071016'; // Example: 91 for India + 10 digit number

    // Pre-filled message (optional)
    const message = 'Hi, I need pest control services in Indore';

    // Create WhatsApp link
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
        <>
            {/* WhatsApp Floating Button */}
            <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-label="Chat on WhatsApp"
            >
                {/* Main Button */}
                <div className="relative">
                    {/* Pulse Animation */}
                    {/* <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span> */}

                    {/* Button */}
                    <div className="relative bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110">
                        <MessageCircle className="w-7 h-7" />
                    </div>

                    {/* Online Status Indicator */}
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
                    </span>
                </div>

                {/* Tooltip */}
                {isHovered && (
                    <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg whitespace-nowrap shadow-xl">
                        <span className="text-sm font-medium">Chat with us on WhatsApp</span>
                        {/* Arrow */}
                        {/* <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
                            <div className="border-8 border-transparent border-l-gray-900"></div>
                        </div> */}
                    </div>
                )}
            </a>
        </>
    );
}
