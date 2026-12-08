import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import {
    Package,
    ShoppingBag,
    ArrowRight,
    CalendarDays,
    Receipt,
    PackageCheck,
    AlertCircle,
    LogIn
} from 'lucide-react'

const MyOrders = () => {

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { user } = useContext(AuthContext)

    useEffect(() => {
        if (!user?.token) {
            setError('Please log in to view your orders.')
            setLoading(false)
            return
        }

        const fetchMyOrders = async () => {
            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/orders/my-orders', {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                })

                const data = await res.json()

                if (res.ok) {
                    setOrders(data.orders || [])
                } else {
                    setError(data.message || 'Failed to load orders.')
                }
            } catch (error) {
                console.error('Error fetching orders:', error)
                setError('Failed to load orders. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchMyOrders()
    }, [user?.token])

    const formatPrice = (price) => {
        return Math.ceil(price)
    }

    const formatDate = (date) => {
        if (!date) return 'Date unavailable'

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }

    const getStatusStyle = (status) => {
        const value = status?.toLowerCase()

        if (value === 'delivered' || value === 'completed') {
            return 'bg-green-500/10 text-green-400 border-green-500/20'
        }

        if (value === 'cancelled' || value === 'canceled' || value === 'failed') {
            return 'bg-red-500/10 text-red-400 border-red-500/20'
        }

        if (value === 'shipped') {
            return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
        }

        return 'bg-orange-500/10 text-orange-400 border-orange-500/20'
    }

    // Loading State
    if (loading) {
        return (
            <main className="min-h-screen bg-[#09090b] text-white px-5 py-12">
                <div className="max-w-5xl mx-auto animate-pulse">

                    <div className="h-10 bg-[#18181b] rounded-lg w-56 mb-4" />
                    <div className="h-4 bg-[#18181b] rounded w-72 mb-12" />

                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 mb-5"
                        >
                            <div className="flex justify-between mb-6">
                                <div className="h-4 bg-[#202024] rounded w-40" />
                                <div className="h-7 bg-[#202024] rounded-full w-24" />
                            </div>

                            <div className="h-4 bg-[#202024] rounded w-48 mb-4" />
                            <div className="h-4 bg-[#202024] rounded w-32" />
                        </div>
                    ))}

                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-orange-500/[0.07] blur-[130px] rounded-full pointer-events-none" />

            <div className="relative max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-20">

                {/* Header */}
                <div className="mb-12">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/[0.07] text-orange-400 text-sm font-medium mb-6">
                        <Package size={16} />
                        Your Shopping History
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">

                        <div>
                            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                                My <span className="text-orange-500">Orders.</span>
                            </h1>

                            <p className="text-gray-400 mt-4 text-sm sm:text-base">
                                Keep track of your purchases and order details.
                            </p>
                        </div>

                        {!error && (
                            <div className="bg-[#111114] border border-white/[0.07] rounded-xl px-5 py-3">
                                <p className="text-gray-500 text-xs mb-1">Total Orders</p>
                                <p className="text-2xl font-bold text-orange-500">
                                    {orders.length}
                                </p>
                            </div>
                        )}

                    </div>

                    <div className="h-px bg-white/[0.07] mt-10" />

                </div>

                {/* Error State */}
                {error ? (

                    <div className="bg-[#111114] border border-white/[0.07] rounded-3xl p-8 sm:p-12 text-center">

                        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
                            <AlertCircle size={30} className="text-red-400" />
                        </div>

                        <h2 className="text-2xl font-semibold mb-3">
                            Unable to Load Orders
                        </h2>

                        <p className="text-gray-400 text-sm mb-7">
                            {error}
                        </p>

                        {!user?.token ? (
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition"
                            >
                                <LogIn size={18} />
                                Log In
                                <ArrowRight size={17} />
                            </Link>
                        ) : (
                            <button
                                onClick={() => window.location.reload()}
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition"
                            >
                                Try Again
                            </button>
                        )}

                    </div>

                ) : orders.length === 0 ? (

                    /* Empty Orders State */
                    <div className="bg-[#111114] border border-white/[0.07] rounded-3xl p-8 sm:p-14 text-center">

                        <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-7">
                            <ShoppingBag size={36} className="text-orange-500" />
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                            No Orders Yet
                        </h2>

                        <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed mb-8">
                            Looks like you haven't placed any orders.
                            Explore our collection and find something you love!
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/10"
                        >
                            <ShoppingBag size={18} />
                            Start Shopping
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                ) : (

                    /* Orders List */
                    <div className="space-y-5">

                        <div className="flex items-center justify-between mb-7">
                            <h2 className="text-xl font-semibold">
                                Recent Orders
                            </h2>

                            <span className="text-sm text-gray-500">
                                {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
                            </span>
                        </div>

                        {orders.map((order) => (

                            <article
                                key={order._id}
                                className="bg-[#111114] border border-white/[0.07] hover:border-orange-500/20 rounded-2xl p-5 sm:p-7 transition-all duration-300"
                            >

                                {/* Order Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.07]">

                                    <div>
                                        <p className="text-xs text-gray-500 mb-2">
                                            ORDER ID
                                        </p>

                                        <p className="text-sm font-medium text-gray-200 break-all">
                                            # {order._id}
                                        </p>
                                    </div>

                                    <span className={`inline-flex items-center gap-2 w-fit px-3.5 py-2 rounded-full border text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}>
                                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                        {order.status || 'Pending'}
                                    </span>

                                </div>

                                {/* Order Information */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5">

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                            <CalendarDays size={19} className="text-orange-500" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">
                                                Order Date
                                            </p>
                                            <p className="text-sm font-medium text-gray-200">
                                                {formatDate(order.createdAt)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                            <Receipt size={19} className="text-orange-500" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">
                                                Total Amount
                                            </p>
                                            <p className="text-sm font-semibold text-orange-400">
                                                ₹{formatPrice(order.totalAmount)}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                {/* Ordered Products */}
                                <div className="bg-[#18181b] border border-white/5 rounded-xl p-4 sm:p-5">

                                    <div className="flex items-center gap-2 mb-4">
                                        <PackageCheck size={17} className="text-orange-500" />
                                        <h3 className="text-sm font-semibold">
                                            Order Items
                                        </h3>
                                    </div>

                                    <div className="space-y-3">
                                        {order.items?.map((item, index) => (
                                            <div
                                                key={item._id || index}
                                                className="flex items-center gap-4 text-sm"
                                            >
                                                {item.productId?.image ? (
                                                    <img
                                                        src={item.productId.image}
                                                        alt={item.productId.name || 'Product'}
                                                        className="w-16 h-16 shrink-0 rounded-lg object-cover bg-white/5"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 shrink-0 rounded-lg bg-white/5" aria-label="No product image available" />
                                                )}
                                                <p className="text-gray-300 min-w-0">
                                                    <span className="truncate inline-block align-bottom max-w-50] sm:max-w-sm">
                                                        {item.productId?.name || 'Product'}
                                                    </span>
                                                    <span className="text-gray-500 ml-2">
                                                        × {item.quantity}
                                                    </span>
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                </div>

                                {/* Order Footer */}
                                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 mt-5">
                                    <p className="text-xs text-gray-500">
                                        Thank you for shopping with T-Mart.
                                    </p>

                                    <p className="text-xs font-medium text-gray-500">
                                        Payment Mode:
                                        <span className="text-orange-400 ml-2">
                                            {order.paymentId.startsWith('cod') ? 'Cash On Delivery' : 'Online'}
                                        </span>
                                    </p>
                                </div>

                            </article>

                        ))}

                    </div>

                )}

                {/* Bottom Shopping Link */}
                {!error && orders.length > 0 && (
                    <div className="mt-12 text-center">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 text-sm font-medium transition"
                        >
                            <ShoppingBag size={17} />
                            Continue Shopping
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                )}

            </div>
        </main>
    )
}

export default MyOrders
