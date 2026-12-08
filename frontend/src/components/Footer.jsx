import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowUpRight } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-[#0B0B0E] border-t border-orange-600/10 text-gray-300">

            <div className="max-w-7xl mx-auto px-5 lg:px-8">

                {/* Main Footer */}
                <div className="py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2 mb-5">
                            <ShoppingBag size={27} className="text-orange-500" />
                            <span className="text-2xl font-bold text-white tracking-tight">
                                T-<span className="text-orange-500">Mart</span>
                            </span>
                        </Link>

                        <p className="text-sm text-gray-400 leading-7 max-w-xs">
                            Your everyday shopping destination. Discover quality
                            products at great prices, all in one place.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">
                            <li>
                                <Link to="/about" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                                    Contact Us
                                </Link>
                            </li>

                            <li>
                                <a href="https://tanmaykarmakar.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">
                                    Developer Portfolio
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Shopping */}
                    <div>
                        <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
                            Explore
                        </h3>

                        <ul className="space-y-4">
                            <li>
                                <Link to="/shop" className="text-sm text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2">
                                    Shop Products <ArrowUpRight size={14} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/cart" className="text-sm text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2">
                                    Shopping Cart <ArrowUpRight size={14} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/orders/my-orders" className="text-sm text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2">
                                    My Orders <ArrowUpRight size={14} />
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <p className="text-xs text-gray-500 text-center sm:text-left">
                        &copy; 2026 T-Mart Store. All rights reserved.
                    </p>

                    <p className="text-xs text-gray-500">
                        Developed by <a href="https://tanmaykarmakar.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-orange-500">Tanmay Karmakar</a>
                    </p>

                </div>

            </div>

        </footer>
    )
}

export default Footer
