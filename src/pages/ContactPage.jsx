// import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
// import { useState } from 'react';
// import { supabase } from '../lib/supabase.js';

// export default function ContactPage() {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         subject: '',
//         message: ''
//     });

//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitStatus, setSubmitStatus] = useState('idle'); // removed TypeScript union type

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setIsSubmitting(true);
//         setSubmitStatus('idle');

//         try {
//             const { error } = await supabase
//                 .from('contact_submissions')
//                 .insert([
//                     {
//                         name: formData.name,
//                         email: formData.email,
//                         phone: formData.phone,
//                         subject: formData.subject,
//                         message: formData.message
//                     }
//                 ]);

//             if (error) throw error;

//             setSubmitStatus('success');
//             setFormData({
//                 name: '',
//                 email: '',
//                 phone: '',
//                 subject: '',
//                 message: ''
//             });
//         } catch (error) {
//             console.error('Error submitting form:', error);
//             setSubmitStatus('error');
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
//             <div className="container mx-auto px-4 py-16">

//                 {/* Header */}
//                 <div className="text-center mb-12 animate-fade-in">
//                     <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
//                         Contact Us
//                     </h1>
//                     <p className="text-gray-600 text-lg">
//                         Get in touch with us for any inquiries or pest control needs
//                     </p>
//                 </div>

//                 {/* Contact + Form Section */}
//                 <div className="grid md:grid-cols-2 gap-12 mb-16">

//                     {/* Contact Info */}
//                     <div className="animate-slide-in-left">
//                         <h2 className="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h2>

//                         <div className="space-y-6">

//                             {/* Phone */}
//                             <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                                 <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
//                                     <Phone className="text-white" size={24} />
//                                 </div>
//                                 <div>
//                                     <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
//                                     <a href="tel:9893071016" className="text-blue-600 hover:text-blue-700 text-lg">
//                                         9893071016
//                                     </a>
//                                     <p className="text-gray-600 text-sm mt-1">Monday - Sunday, 24/7</p>
//                                 </div>
//                             </div>

//                             {/* Email */}
//                             <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                                 <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
//                                     <Mail className="text-white" size={24} />
//                                 </div>
//                                 <div>
//                                     <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
//                                     <a
//                                         href="mailto:elishbapc1968@gmail.com"
//                                         className="text-blue-600 hover:text-blue-700 break-all"
//                                     >
//                                         elishbapc1968@gmail.com
//                                     </a>
//                                     <p className="text-gray-600 text-sm mt-1">We'll respond within 24 hours</p>
//                                 </div>
//                             </div>

//                             {/* Location */}
//                             <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                                 <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
//                                     <MapPin className="text-white" size={24} />
//                                 </div>
//                                 <div>
//                                     <h3 className="font-semibold text-gray-800 mb-1">Service Area</h3>
//                                     <p className="text-gray-600">Indore & Nearby Areas</p>
//                                     <p className="text-gray-600 text-sm mt-1">
//                                         Serving residential and commercial properties
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Hours */}
//                             <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                                 <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
//                                     <Clock className="text-white" size={24} />
//                                 </div>
//                                 <div>
//                                     <h3 className="font-semibold text-gray-800 mb-1">Business Hours</h3>
//                                     <p className="text-gray-600">24/7 Emergency Service</p>
//                                     <p className="text-gray-600 text-sm mt-1">
//                                         Available round the clock for urgent pest control needs
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Contact Form */}
//                     <div className="bg-white p-8 rounded-xl shadow-xl animate-slide-in-right">

//                         <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us A Message</h2>

//                         {submitStatus === 'success' && (
//                             <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
//                                 Thank you! Your message has been sent successfully.
//                             </div>
//                         )}

//                         {submitStatus === 'error' && (
//                             <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
//                                 Sorry, there was an error sending your message. Please try again.
//                             </div>
//                         )}

//                         <form onSubmit={handleSubmit} className="space-y-4">

//                             {/* Name */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Full Name *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     required
//                                     value={formData.name}
//                                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                                     placeholder="Enter your name"
//                                 />
//                             </div>

//                             {/* Email */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Email Address *
//                                 </label>
//                                 <input
//                                     type="email"
//                                     required
//                                     value={formData.email}
//                                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                                     placeholder="your@email.com"
//                                 />
//                             </div>

//                             {/* Phone */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Phone Number *
//                                 </label>
//                                 <input
//                                     type="tel"
//                                     required
//                                     value={formData.phone}
//                                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                                     placeholder="Your phone number"
//                                 />
//                             </div>

//                             {/* Subject */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Subject *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     required
//                                     value={formData.subject}
//                                     onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                                     placeholder="How can we help?"
//                                 />
//                             </div>

//                             {/* Message */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Message *
//                                 </label>
//                                 <textarea
//                                     required
//                                     rows="5"
//                                     value={formData.message}
//                                     onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
//                                     placeholder="Tell us about your pest control needs..."
//                                 />
//                             </div>

//                             {/* Submit Button */}
//                             <button
//                                 type="submit"
//                                 disabled={isSubmitting}
//                                 className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
//                             >
//                                 {isSubmitting ? (
//                                     <>Sending...</>
//                                 ) : (
//                                     <>
//                                         <Send size={20} />
//                                         Send Message
//                                     </>
//                                 )}
//                             </button>

//                         </form>
//                     </div>
//                 </div>

//                 {/* Emergency Contact */}
//                 <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 px-8 rounded-xl shadow-xl text-center relative overflow-hidden">
//                     <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>

//                     <div className="relative">
//                         <h3 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h3>
//                         <p className="text-gray-300 mb-6 text-lg">
//                             Call us now for emergency pest control services
//                         </p>

//                         <a
//                             href="tel:9893071016"
//                             className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-10 py-4 rounded-lg font-bold text-xl shadow-lg hover:scale-105 transition-all"
//                         >
//                             9893071016
//                         </a>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// }





import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    //     const handleSubmit = (e) => {
    //         e.preventDefault();
    //         setIsSubmitting(true);

    //         const phoneNumber = "9893071016"; // your WhatsApp number

    //         const whatsappMessage =
    //             `📩 *New Contact Form Submission*  

    // 👤 *Name:* ${formData.name}
    // 📧 *Email:* ${formData.email}
    // 📱 *Phone:* ${formData.phone}
    // 📝 *Subject:* ${formData.subject}

    // 💬 *Message:*  
    // ${formData.message}
    // `;

    //         const encodedMessage = encodeURIComponent(whatsappMessage);

    //         const whatsappURL = `https://wa.me/91${phoneNumber}?text=${encodedMessage}`;
    //         window.location.href = whatsappURL;

    //         setIsSubmitting(false);
    //     };

    //     const handleSubmit = (e) => {
    //         e.preventDefault();
    //         setIsSubmitting(true);

    //         const phoneNumber = "9893071016";

    //         const whatsappMessage = `
    // 📩 *New Contact Form Submission*

    // 👤 *Name:* ${formData.name}
    // 📧 *Email:* ${formData.email}
    // 📱 *Phone:* ${formData.phone}
    // 📝 *Subject:* ${formData.subject}

    // 💬 *Message:* 
    // ${formData.message}

    // ------------------------------
    // 🕒 Sent from Contact Form
    // `;

    //         const encodedMessage = encodeURIComponent(whatsappMessage);
    //         const whatsappURL = `https://wa.me/91${phoneNumber}?text=${encodedMessage}`;

    //         window.location.href = whatsappURL;

    //         setIsSubmitting(false);
    //     };



    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const phoneNumber = "+919893071016";

        const msg =
            `Hi,%0A` +
            `You have received a new contact form message.%0A%0A` +
            `Contact Details:%0A` +
            `- Name: ${formData.name}%0A` +
            `- Email: ${formData.email}%0A` +
            `- Phone: ${formData.phone}%0A` +
            `- Subject: ${formData.subject}%0A%0A` +
            `Message:%0A${formData.message}%0A%0A` +
            `Please respond to the customer.`;

        const cleaned = phoneNumber.replace(/\D/g, "");
        const finalPhone = cleaned.startsWith("91") ? cleaned : "91" + cleaned;

        // MOST IMPORTANT FIX — use api.whatsapp.com
        const url = `https://api.whatsapp.com/send?phone=${finalPhone}&text=${msg}`;

        window.open(url, "_blank");

        setIsSubmitting(false);
    };






    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto px-4 py-16">

                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
                        Contact Us
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Get in touch with us for any inquiries or pest control needs
                    </p>
                </div>

                {/* Contact + Form Section */}
                <div className="grid md:grid-cols-2 gap-12 mb-16">

                    {/* Contact Info */}
                    <div className="animate-slide-in-left">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h2>

                        <div className="space-y-6">

                            {/* Phone */}
                            <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                                    <Phone className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                                    <a href="tel:9893071016" className="text-blue-600 hover:text-blue-700 text-lg">
                                        9893071016
                                    </a>
                                    <p className="text-gray-600 text-sm mt-1">Monday - Sunday, 24/7</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                                    <Mail className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                                    <a
                                        href="mailto:elishbapc1968@gmail.com"
                                        className="text-blue-600 hover:text-blue-700 break-all"
                                    >
                                        elishbapc1968@gmail.com
                                    </a>
                                    <p className="text-gray-600 text-sm mt-1">We'll respond within 24 hours</p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                                    <MapPin className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Service Area</h3>
                                    <p className="text-gray-600">Indore & Nearby Areas</p>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Serving residential and commercial properties
                                    </p>
                                </div>
                            </div>

                            {/* Hours */}
                            <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                                    <Clock className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Business Hours</h3>
                                    <p className="text-gray-600">24/7 Emergency Service</p>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Available round the clock for urgent pest control needs
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-xl shadow-xl animate-slide-in-right">

                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us A Message</h2>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter your name"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="your@email.com"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Your phone number"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="How can we help?"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    required
                                    rows="5"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                                    placeholder="Tell us about your pest control needs..."
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? "Sending..." : (
                                    <>
                                        <Send size={20} />
                                        Send Message via WhatsApp
                                    </>
                                )}
                            </button>

                        </form>
                    </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 px-8 rounded-xl shadow-xl text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>

                    <div className="relative">
                        <h3 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h3>
                        <p className="text-gray-300 mb-6 text-lg">
                            Call us now for emergency pest control services
                        </p>

                        <a
                            href="tel:9893071016"
                            className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-10 py-4 rounded-lg font-bold text-xl shadow-lg hover:scale-105 transition-all"
                        >
                            9893071016
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}
