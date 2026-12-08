import React, { useState, useContext, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { clearCart } from '../redux/cartSlice.js'
import {
    ShoppingBag,
    MapPin,
    User,
    Phone,
    Home,
    Map,
    CreditCard,
    ShieldCheck,
    Truck,
    ArrowLeft,
    ArrowRight,
    LockKeyhole,
    Package
} from 'lucide-react'

const Checkout = () => {

    const { user } = useContext(AuthContext)
    const cartItems = useSelector((state) => state.cart.cartItems)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [address, setAddress] = useState({
        fullName: '',
        landmark: '',
        village: '',
        post: '',
        district: '',
        state: '',
        pinCode: '',
        phoneNumber: ''
    })

    useEffect(() => {
        if (!user?.token) return

        const loadSavedAddress = async () => {
            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/auth/profile', {
                    headers: { Authorization: `Bearer ${user.token}` }
                })
                if (!res.ok) return

                const { user: profileUser } = await res.json()
                const savedAddress = profileUser?.address || {}

                setAddress(current => ({
                    ...current,
                    fullName: savedAddress.fullname || profileUser?.name || '',
                    landmark: savedAddress.landmark || '',
                    village: savedAddress.village || '',
                    post: savedAddress.post || '',
                    district: savedAddress.district || '',
                    state: savedAddress.state || '',
                    pinCode: savedAddress.pinCode || '',
                    phoneNumber: savedAddress.phoneNumber || profileUser?.phoneNumber || ''
                }))
            } catch (error) {
                console.error('Could not load saved checkout address:', error)
            }
        }

        loadSavedAddress()
    }, [user?.token])

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    const handleAddressChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        })
    }

    const handlePayment = async () => {
        try {
            const orderRes = await fetch((import.meta.env.VITE_API_URL || '') + '/api/payment/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ amount: totalPrice })
            })

            const orderData = await orderRes.json()

            if (!orderData.ok) {
                const fallback = window.confirm(
                    "Some problem on online payment!. Press OK to cash on delivery"
                )

                if (fallback) {
                    return bypassPayment()
                } else {
                    return alert("Payment failed to intialize")
                }
            }

            const options = {
                key: 'rzp_test_dummykey123',
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'T Mart',
                description: "Test Transaction",
                order_id: orderData.id,

                handler: async function (response) {
                    const verifyRes = await fetch((import.meta.env.VITE_API_URL || '') + '/api/payment/verify', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(response)
                    })

                    if (verifyRes.ok) {
                        const saveOrderRes = await fetch((import.meta.env.VITE_API_URL || '') + '/api/orders', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${user.token}`
                            },
                            body: JSON.stringify({
                                items: cartItems.map(({ id, quantity, price }) => ({
                                    productId: id,
                                    quantity,
                                    price
                                })),
                                totalAmount: totalPrice,
                                address,
                                paymentId: response.razorpay_payment_id
                            })
                        })

                        if (saveOrderRes.ok) {
                            dispatch(clearCart())
                            navigate('/ordersuccess')
                        } else {
                            alert('Order saving failed')
                        }
                    } else {
                        alert('Payment verification failed')
                    }
                },

                prefill: {
                    name: address.fullName,
                    email: user?.email,
                    contact: address.phoneNumber
                },

                theme: {
                    color: '#FF6900'
                }
            }

            const rzp1 = new window.Razorpay(options)
            rzp1.open()

        } catch (error) {
            console.error(error)
        }
    }

    const bypassPayment = async () => {
        const saveOrderRes = await fetch((import.meta.env.VITE_API_URL || '') + '/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`
            },
            body: JSON.stringify({
                items: cartItems.map(({ id, quantity, price }) => ({
                    productId: id,
                    quantity,
                    price
                })),
                totalAmount: totalPrice,
                address,
                paymentId: `cod_txn_by_${user?.email || 'user'}_date_${Date.now()}`
            })
        })

        if (saveOrderRes.ok) {
            dispatch(clearCart())
            navigate('/ordersuccess')
        }
        else {
            const errorData = await saveOrderRes.json()
            alert(errorData.message || 'Could not save your order')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!user) {
            alert("Please login")
            navigate('/login')
            return
        }

        if (cartItems.length === 0) {
            alert('Your cart is empty')
            navigate('/products')
            return
        }

        handlePayment()
    }

    const inputClass = "w-full bg-[#09090b] border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"

    const labelClass = "block text-gray-300 text-sm font-medium mb-2"

    const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"

    return (
        <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute -top-40 -right-20 w-112.5 h-112.5 bg-orange-500/6 blur-[140px] rounded-full pointer-events-none"></div>

            <div className="absolute top-125 -left-40 w-100 h-100 bg-orange-500/4 blur-[140px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 relative">

                {/* Heading */}
                <div className="mb-10">

                    <Link
                        to="/cart"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm transition-colors mb-7"
                    >
                        <ArrowLeft size={17} />
                        Back to Cart
                    </Link>

                    <div>
                        <span className="inline-flex items-center gap-2 text-orange-400 text-xs font-semibold uppercase tracking-[2px] mb-3">
                            <ShoppingBag size={15} />
                            Almost There
                        </span>

                        <h1 className="text-3xl sm:text-4xl font-bold">
                            Checkout
                            <span className="text-orange-500">.</span>
                        </h1>

                        <p className="text-gray-500 text-sm mt-3">
                            Enter your delivery details and complete your order.
                        </p>
                    </div>

                </div>

                {cartItems.length === 0 ? (

                    /* Empty Cart */
                    <div className="bg-[#111114] border border-white/[0.07] rounded-3xl px-6 py-20 text-center">

                        <div className="w-20 h-20 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag size={35} className="text-orange-400" />
                        </div>

                        <h2 className="text-2xl font-bold">
                            Your Cart is Empty
                        </h2>

                        <p className="text-gray-500 text-sm mt-3">
                            Add some products before proceeding to checkout.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl mt-8 transition"
                        >
                            Start Shopping
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                ) : (

                    <form onSubmit={handleSubmit}>

                        <div className="grid lg:grid-cols-3 gap-8 items-start">

                            {/* Shipping Address */}
                            <div className="lg:col-span-2">

                                <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 sm:p-8">

                                    {/* Section Heading */}
                                    <div className="flex items-center gap-4 mb-8">

                                        <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                                            <MapPin size={22} className="text-orange-400" />
                                        </div>

                                        <div>
                                            <h2 className="text-xl font-bold">
                                                Shipping Address
                                            </h2>

                                            <p className="text-gray-500 text-xs mt-1">
                                                Where should we deliver your order?
                                            </p>
                                        </div>

                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-5">

                                        {/* Full Name */}
                                        <div className="sm:col-span-2">

                                            <label htmlFor="fullName" className={labelClass}>
                                                Full Name
                                            </label>

                                            <div className="relative">
                                                <User size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="fullName"
                                                    name="fullName"
                                                    value={address.fullName}
                                                    onChange={handleAddressChange}
                                                    placeholder="Enter your full name"
                                                    autoComplete="name"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* Landmark */}
                                        <div>

                                            <label htmlFor="landmark" className={labelClass}>
                                                Landmark
                                            </label>

                                            <div className="relative">
                                                <MapPin size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="landmark"
                                                    name="landmark"
                                                    value={address.landmark}
                                                    onChange={handleAddressChange}
                                                    placeholder="Nearby landmark"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* Village */}
                                        <div>

                                            <label htmlFor="village" className={labelClass}>
                                                Village / Area
                                            </label>

                                            <div className="relative">
                                                <Home size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="village"
                                                    name="village"
                                                    value={address.village}
                                                    onChange={handleAddressChange}
                                                    placeholder="Village or area"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* Post Office */}
                                        <div>

                                            <label htmlFor="post" className={labelClass}>
                                                Post Office
                                            </label>

                                            <div className="relative">
                                                <Package size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="post"
                                                    name="post"
                                                    value={address.post}
                                                    onChange={handleAddressChange}
                                                    placeholder="Post office"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* District */}
                                        <div>

                                            <label htmlFor="district" className={labelClass}>
                                                District
                                            </label>

                                            <div className="relative">
                                                <Map size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="district"
                                                    name="district"
                                                    value={address.district}
                                                    onChange={handleAddressChange}
                                                    placeholder="Enter district"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* State */}
                                        <div>

                                            <label htmlFor="state" className={labelClass}>
                                                State
                                            </label>

                                            <div className="relative">
                                                <Map size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="state"
                                                    name="state"
                                                    value={address.state}
                                                    onChange={handleAddressChange}
                                                    placeholder="Enter state"
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* PIN Code */}
                                        <div>

                                            <label htmlFor="pinCode" className={labelClass}>
                                                PIN Code
                                            </label>

                                            <div className="relative">
                                                <MapPin size={18} className={iconClass} />

                                                <input
                                                    type="text"
                                                    id="pinCode"
                                                    name="pinCode"
                                                    value={address.pinCode}
                                                    onChange={handleAddressChange}
                                                    placeholder="6-digit PIN code"
                                                    inputMode="numeric"
                                                    pattern="[0-9]{6}"
                                                    maxLength={6}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                        {/* Phone */}
                                        <div>

                                            <label htmlFor="phoneNumber" className={labelClass}>
                                                Phone Number
                                            </label>

                                            <div className="relative">
                                                <Phone size={18} className={iconClass} />

                                                <input
                                                    type="tel"
                                                    id="phoneNumber"
                                                    name="phoneNumber"
                                                    value={address.phoneNumber}
                                                    onChange={handleAddressChange}
                                                    placeholder="Enter phone number"
                                                    autoComplete="tel"
                                                    inputMode="numeric"
                                                    pattern="[0-9]{10}"
                                                    maxLength={10}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>

                                        </div>

                                    </div>

                                    {/* Address Note */}
                                    <div className="flex items-start gap-3 bg-[#09090b] border border-white/[0.07] rounded-xl p-4 mt-7">

                                        <ShieldCheck size={19} className="text-orange-400 shrink-0 mt-0.5" />

                                        <p className="text-gray-500 text-xs leading-6">
                                            Please make sure your delivery details are correct to avoid any delays with your order.
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* Order Summary */}
                            <div className="lg:sticky lg:top-24 space-y-5">

                                <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6">

                                    <h2 className="text-xl font-bold">
                                        Order Summary
                                    </h2>

                                    <p className="text-gray-500 text-sm mt-2">
                                        Review your order before payment.
                                    </p>

                                    {/* Items */}
                                    <div className="space-y-4 mt-7 max-h-64 overflow-y-auto pr-1">

                                        {cartItems.map((item) => (

                                            <div
                                                key={item.id}
                                                className="flex items-center gap-3"
                                            >

                                                <div className="w-14 h-14 bg-[#09090b] rounded-xl overflow-hidden shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-contain p-1"
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <p className="text-white text-sm font-medium truncate">
                                                        {item.name}
                                                    </p>

                                                    <p className="text-gray-500 text-xs mt-1">
                                                        Qty: {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="text-orange-400 text-sm font-semibold whitespace-nowrap">
                                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                    {/* Price Details */}
                                    <div className="border-t border-white/8 mt-6 pt-5 space-y-4">

                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">
                                                Subtotal
                                            </span>

                                            <span className="text-white font-medium">
                                                ₹{totalPrice.toLocaleString('en-IN')}
                                            </span>
                                        </div>

                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">
                                                Shipping
                                            </span>

                                            <span className="text-green-400 font-medium">
                                                Free
                                            </span>
                                        </div>

                                        <div className="border-t border-white/8 pt-5 flex justify-between items-center">
                                            <span className="text-white font-semibold">
                                                Total to Pay
                                            </span>

                                            <span className="text-2xl font-bold text-orange-400">
                                                ₹{totalPrice.toLocaleString('en-IN')}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Payment Button */}
                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl mt-7 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 group"
                                    >
                                        <CreditCard size={19} />
                                        Pay Now
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    <p className="text-center text-gray-600 text-xs mt-4">
                                        You will proceed to secure payment.
                                    </p>

                                </div>

                                {/* Benefits */}
                                <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5 space-y-4">

                                    <div className="flex items-center gap-3">
                                        <LockKeyhole size={18} className="text-orange-400" />
                                        <span className="text-gray-400 text-sm">
                                            Secure payment process
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Truck size={18} className="text-orange-400" />
                                        <span className="text-gray-400 text-sm">
                                            Reliable delivery service
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <ShieldCheck size={18} className="text-orange-400" />
                                        <span className="text-gray-400 text-sm">
                                            Safe shopping experience
                                        </span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </form>

                )}

                {/* Bottom Note */}
                <p className="text-center text-gray-600 text-xs mt-12">
                    © 2026 T-Mart Store. All rights reserved.
                </p>

            </div>

        </div>
    )
}

export default Checkout
