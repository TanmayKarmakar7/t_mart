
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    ArrowRight,
    Headphones
} from 'lucide-react'

const Contact = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log('Contact Form Data:', formData)

        // Connect your contact API here.

        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        })
    }

    const contactDetails = [
        {
            icon: Mail,
            title: 'Email Us',
            value: 'support@tmart.com',
            description: 'Send us your questions anytime.'
        },
        {
            icon: Phone,
            title: 'Call Us',
            value: '+91 0123456789',
            description: "We're happy to assist you."
        },
        {
            icon: MapPin,
            title: 'Our Location',
            value: 'West Bengal, India',
            description: 'Serving customers online.'
        },
        {
            icon: Clock,
            title: 'Working Hours',
            value: 'Mon - Sat',
            description: '9:00 AM - 6:00 PM'
        }
    ]

    return (
        <div className="bg-[#09090b] min-h-screen text-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#0d0d10]">

                <div className="absolute -top-40 right-0 w-125 h-125 bg-orange-500/10 blur-[150px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-28 relative">

                    <div className="max-w-3xl mx-auto text-center">

                        <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-7">
                            <MessageCircle size={16} />
                            We'd Love to Hear From You
                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                            Let's Start a
                            <span className="block text-orange-500 mt-2">
                                Conversation.
                            </span>
                        </h1>

                        <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-2xl mx-auto">
                            Have a question, need assistance, or want to share
                            your feedback? We're always happy to hear from you.
                        </p>

                    </div>
                </div>
            </section>

            {/* Contact Information */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {contactDetails.map((item, index) => (
                        <div
                            key={index}
                            className="group bg-[#111114] border border-white/6 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                <item.icon size={23} />
                            </div>

                            <h3 className="text-white font-semibold text-lg mt-5">
                                {item.title}
                            </h3>

                            <p className="text-orange-400 text-sm font-medium mt-2 wrap-break-word">
                                {item.value}
                            </p>

                            <p className="text-gray-500 text-sm mt-2">
                                {item.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Contact Form Section */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">

                <div className="grid lg:grid-cols-5 gap-8">

                    {/* Left Content */}
                    <div className="lg:col-span-2 relative overflow-hidden bg-linear-to-br from-[#19130f] to-[#111114] border border-orange-500/10 rounded-3xl p-8 sm:p-10">

                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-orange-500/10 blur-[90px] rounded-full"></div>

                        <div className="relative">

                            <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-center text-orange-400">
                                <Headphones size={28} />
                            </div>

                            <h2 className="text-3xl font-bold mt-8 leading-tight">
                                We're Here
                                <span className="block text-orange-500">
                                    to Help You.
                                </span>
                            </h2>

                            <p className="text-gray-400 leading-8 mt-5">
                                Your experience matters to us. Whether it's
                                about an order, a product, or anything else,
                                feel free to reach out.
                            </p>

                            <div className="mt-10 space-y-5">

                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                                        <Mail size={17} />
                                    </div>
                                    <span className="text-sm">Friendly customer support</span>
                                </div>

                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                                        <MessageCircle size={17} />
                                    </div>
                                    <span className="text-sm">Your feedback matters</span>
                                </div>

                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                                        <Clock size={17} />
                                    </div>
                                    <span className="text-sm">We're ready to assist</span>
                                </div>

                            </div>

                            <div className="mt-12 pt-7 border-t border-white/10">
                                <p className="text-gray-500 text-sm">
                                    Looking for something to shop?
                                </p>

                                <Link
                                    to="/products"
                                    className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold mt-3 transition-colors"
                                >
                                    Explore Products
                                    <ArrowRight size={17} />
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3 bg-[#111114] border border-white/6 rounded-3xl p-7 sm:p-10">

                        <div className="mb-8">
                            <p className="text-orange-400 uppercase tracking-[3px] text-xs font-semibold mb-3">
                                Contact Form
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-bold">
                                Send Us a Message
                            </h2>

                            <p className="text-gray-500 text-sm mt-3">
                                Fill in the details below and we'll be happy to hear from you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Name and Email */}
                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-600 outline-none focus:border-orange-500 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-600 outline-none focus:border-orange-500 transition-colors"
                                    />
                                </div>

                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this about?"
                                    required
                                    className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-600 outline-none focus:border-orange-500 transition-colors"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="6"
                                    required
                                    className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-600 outline-none focus:border-orange-500 transition-colors resize-none"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                        </form>

                    </div>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">

                <div className="bg-[#111114] border border-white/6 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">

                    <div>
                        <h2 className="text-2xl font-bold">
                            Ready to Start Shopping?
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Explore our collection and find something you love.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-xl font-semibold transition-colors"
                    >
                        Shop Now
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

        </div>
    )
}

export default Contact
