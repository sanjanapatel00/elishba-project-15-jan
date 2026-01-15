




import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const services = [
    'Residential Pest Control',
    'Commercial Pest Control',
    'Termite Treatment',
    'Rodent Control',
    'Cockroach Control',
    'Bed Bug Treatment',
    'Mosquito Control',
    'Ant Control',
    'Other',
];

const propertyTypes = [
    'Residential Home',
    'Apartment',
    'Office',
    'Restaurant',
    'Retail Store',
    'Warehouse',
    'Industrial Facility',
    'Other',
];

export default function QuotePage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        propertyType: "",
        serviceNeeded: "",
        propertySize: "",
        urgency: "normal",
        preferredDate: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Build WhatsApp Message
        const whatsappMessage =
            `🟢 *New Pest Control Quote Request*

👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
📧 *Email:* ${formData.email}

📍 *Address:* ${formData.address}
🏠 *Property Type:* ${formData.propertyType}
🐛 *Service Needed:* ${formData.serviceNeeded}
📏 *Property Size:* ${formData.propertySize}

⏳ *Urgency:* ${formData.urgency}
📅 *Preferred Date:* ${formData.preferredDate || 'Not Selected'}

📝 *Additional Details:* 
${formData.message || 'No additional details provided.'}


-- Sent via Website Form`;

        const encodedMessage = encodeURIComponent(whatsappMessage);

        const phoneNumber = "+919893071016"; // YOUR WHATSAPP NUMBER

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.location.href = whatsappURL;

        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto px-4 py-6">

                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-2">
                        Get A Free Quote
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Tell us about your pest control needs and we'll contact you on WhatsApp
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-6 md:p-12 rounded-xl shadow-xl">

                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Request Your Free Quote</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Name + Phone */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                        placeholder="Your phone number"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 border rounded-lg"
                                    placeholder="your@email.com"
                                />
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Property Address *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full px-4 py-3 border rounded-lg"
                                    placeholder="Enter property address"
                                />
                            </div>

                            {/* Property & Service */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type *</label>
                                    <select
                                        required
                                        value={formData.propertyType}
                                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                    >
                                        <option value="">Select property type</option>
                                        {propertyTypes.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed *</label>
                                    <select
                                        required
                                        value={formData.serviceNeeded}
                                        onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                    >
                                        <option value="">Select service</option>
                                        {services.map((service) => (
                                            <option key={service} value={service}>{service}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Size + Date */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Size (sq ft)</label>
                                    <input
                                        type="text"
                                        value={formData.propertySize}
                                        onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                        placeholder="e.g., 1500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                                    <input
                                        type="date"
                                        value={formData.preferredDate}
                                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                                        className="w-full px-4 py-3 border rounded-lg"
                                    />
                                </div>
                            </div>

                            {/* Urgency */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level *</label>
                                <select
                                    required
                                    value={formData.urgency}
                                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                                    className="w-full px-4 py-3 border rounded-lg"
                                >
                                    <option value="normal">Normal (1–2 days)</option>
                                    <option value="urgent">Urgent (24 hours)</option>
                                    <option value="emergency">Emergency (Immediate)</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details</label>
                                <textarea
                                    rows="5"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 border rounded-lg resize-none"
                                    placeholder="Tell us more about your pest problem..."
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? "Redirecting..." : <><Send size={20} /> Request Free Quote</>}
                            </button>

                            <p className="text-center text-sm text-gray-600">
                                You will be redirected to WhatsApp to send your request.
                            </p>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}
