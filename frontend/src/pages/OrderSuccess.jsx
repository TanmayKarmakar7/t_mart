import React from 'react'
import { Link } from 'react-router-dom'
import {
    Check,
    Package,
    ShoppingBag,
    ArrowRight,
    Truck,
    ShieldCheck
} from 'lucide-react'

const OrderSuccess = () => {

    return (
        <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden flex items-center justify-center px-5 py-16">

            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-87.5 bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="relative w-full max-w-2xl">

                {/* Success Card */}
                <div className="bg-[#111114] border border-white/[0.07] rounded-3xl p-7 sm:p-12 text-center shadow-2xl">

                    {/* Success Icon */}
                    <div className="relative w-24 h-24 mx-auto mb-8">

                        <div className="absolute inset-0 bg-green-500/10 rounded-full animate-ping opacity-40" />

                        <div className="relative w-24 h-24 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                                <Check size={36} strokeWidth={3} className="text-white" />
                            </div>
                        </div>

                    </div>

                    {/* Success Message */}
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
                        <Check size={15} />
                        Order Confirmed
                    </span>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
                        Thank You for
                        <span className="block text-orange-500 mt-2">
                            Your Order!
                        </span>
                    </h1>

                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                        Your order has been placed successfully.
                        We're getting everything ready and will make
                        sure it reaches you as soon as possible.
                    </p>

                    {/* Order Status */}
                    <div className="grid grid-cols-2 gap-4 mt-10">

                        <div className="bg-[#18181b] border border-white/6 rounded-2xl p-5">
                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-3">
                                <Package size={22} className="text-orange-500" />
                            </div>

                            <h3 className="text-sm font-semibold mb-1">
                                Order Placed
                            </h3>

                            <p className="text-xs text-gray-500">
                                Successfully confirmed
                            </p>
                        </div>

                        <div className="bg-[#18181b] border border-white/6 rounded-2xl p-5">
                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-3">
                                <Truck size={22} className="text-orange-500" />
                            </div>

                            <h3 className="text-sm font-semibold mb-1">
                                Coming Soon
                            </h3>

                            <p className="text-xs text-gray-500">
                                Preparing your order
                            </p>
                        </div>

                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-10">

                        <Link
                            to="/products"
                            className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20"
                        >
                            <ShoppingBag size={18} />
                            Continue Shopping
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            to="/orders/my-orders"
                            className="flex-1 flex items-center justify-center gap-2 bg-white/4 hover:bg-white/8 border border-white/8 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300"
                        >
                            View My Orders
                        </Link>

                    </div>

                    {/* Footer Note */}
                    <div className="flex items-center justify-center gap-2 mt-8 text-xs text-gray-500">
                        <ShieldCheck size={16} className="text-orange-500" />
                        Thank you for shopping with T-Mart
                    </div>

                </div>

                {/* Bottom Brand */}
                <p className="text-center text-gray-600 text-xs mt-7">
                    © 2026 T-Mart Store. All rights reserved.
                </p>

            </div>
        </div>
    )
}

export default OrderSuccess