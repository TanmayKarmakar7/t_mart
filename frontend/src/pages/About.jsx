import React from 'react'
import { Link } from 'react-router-dom'
import {
    ShoppingBag,
    Truck,
    ShieldCheck,
    Headphones,
    Heart,
    ArrowRight,
    Target,
    Users,
    Award
} from 'lucide-react'

const About = () => {
    return (
        <div className="bg-[#09090b] min-h-screen text-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#0d0d10]">

                <div className="absolute -top-40 right-0 w-125 h-125 bg-orange-500/10 blur-[150px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 relative">

                    <div className="max-w-3xl mx-auto text-center">

                        <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-7">
                            <ShoppingBag size={16} />
                            Get to Know Us
                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                            More Than Shopping,
                            <span className="block text-orange-500 mt-2">
                                It's an Experience.
                            </span>
                        </h1>

                        <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-2xl mx-auto">
                            Welcome to T-Mart, your destination for discovering
                            quality products, great value, and a better way to shop online.
                        </p>

                        <div className="flex justify-center mt-9">
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
                            >
                                Explore Products
                                <ArrowRight size={19} />
                            </Link>
                        </div>

                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">

                <div className="grid md:grid-cols-2 gap-14 items-center">

                    {/* Visual */}
                    <div className="relative">

                        <div className="absolute inset-0 bg-orange-500/10 blur-[100px] rounded-full"></div>

                        <div className="relative bg-[#111114] border border-white/[0.07] rounded-3xl p-10 sm:p-16 flex items-center justify-center min-h-87.5">

                            <div className="absolute inset-5 border border-white/5 rounded-2xl"></div>

                            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                                <ShoppingBag
                                    size={110}
                                    strokeWidth={1.2}
                                    className="text-orange-500"
                                />
                            </div>

                            <div className="absolute bottom-7 right-7 bg-[#1a1a1f] border border-white/10 rounded-xl px-5 py-3">
                                <p className="text-orange-400 font-bold text-lg">T-Mart</p>
                                <p className="text-gray-500 text-xs">Shop with confidence</p>
                            </div>

                        </div>
                    </div>

                    {/* Content */}
                    <div>

                        <p className="text-orange-400 uppercase tracking-[3px] text-sm font-semibold mb-4">
                            Our Story
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                            Making Online Shopping
                            <span className="text-orange-500"> Simple & Better.</span>
                        </h2>

                        <p className="text-gray-400 leading-8 mt-6">
                            At T-Mart, we believe shopping should be simple,
                            convenient, and enjoyable. That's why we're building
                            an online destination where finding the products
                            you need feels effortless.
                        </p>

                        <p className="text-gray-400 leading-8 mt-4">
                            From exploring different categories to discovering
                            products that fit your lifestyle, our goal is to
                            make every step of your shopping journey smooth
                            and straightforward.
                        </p>

                        <div className="grid grid-cols-2 gap-5 mt-9">

                            <div className="border-l-2 border-orange-500 pl-4">
                                <Target size={22} className="text-orange-400 mb-3" />
                                <h3 className="text-white font-semibold">Our Mission</h3>
                                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                                    Make shopping easy and accessible.
                                </p>
                            </div>

                            <div className="border-l-2 border-orange-500 pl-4">
                                <Heart size={22} className="text-orange-400 mb-3" />
                                <h3 className="text-white font-semibold">Our Vision</h3>
                                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                                    Create a better shopping experience.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-[#0e0e11] border-y border-white/5 py-20 md:py-24">

                <div className="max-w-7xl mx-auto px-5 sm:px-8">

                    <div className="text-center max-w-2xl mx-auto mb-14">

                        <p className="text-orange-400 uppercase tracking-[3px] text-sm font-semibold mb-4">
                            Why T-Mart
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-bold">
                            Shopping Made
                            <span className="text-orange-500"> Better.</span>
                        </h2>

                        <p className="text-gray-400 mt-5 leading-7">
                            We're focused on creating a shopping experience
                            that puts convenience and customers first.
                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {[
                            {
                                icon: ShoppingBag,
                                title: 'Quality Products',
                                description: 'Explore a collection of products selected for your everyday needs.'
                            },
                            {
                                icon: Truck,
                                title: 'Convenient Shopping',
                                description: 'Discover and shop for your favourite products from anywhere.'
                            },
                            {
                                icon: ShieldCheck,
                                title: 'Secure Experience',
                                description: 'Enjoy a straightforward shopping experience with security in mind.'
                            },
                            {
                                icon: Headphones,
                                title: 'Customer Support',
                                description: "We're here to help make your shopping journey easier."
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="group bg-[#151518] border border-white/6 rounded-2xl p-7 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                    <item.icon size={26} />
                                </div>

                                <h3 className="text-white text-lg font-semibold mt-6">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-7 mt-3">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Brand Values */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24">

                <div className="bg-linear-to-br from-[#19130f] to-[#111114] border border-orange-500/10 rounded-3xl p-8 sm:p-12 md:p-16">

                    <div className="max-w-2xl mx-auto text-center">

                        <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-center mx-auto">
                            <Award size={30} className="text-orange-400" />
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold mt-7">
                            Built Around
                            <span className="text-orange-500"> You.</span>
                        </h2>

                        <p className="text-gray-400 leading-8 mt-5">
                            Every detail of T-Mart is designed with one goal
                            in mind: making your online shopping experience
                            more convenient, enjoyable, and accessible.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-semibold mt-8 transition-all duration-300"
                        >
                            Start Exploring
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </div>
            </section>

        </div>
    )
}

export default About
