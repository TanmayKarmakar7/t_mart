import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { addToCart, clearCart, removeFromCart } from '../redux/cartSlice.js'
import {
    ShoppingBag,
    ShoppingCart,
    Trash2,
    Plus,
    Minus,
    ArrowRight,
    ArrowLeft,
    Package,
    ShieldCheck,
    Truck,
    Eraser
} from 'lucide-react'

const Cart = () => {

    const cartItems = useSelector((state) => state.cart.cartItems)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleRemove = (id) => {
        dispatch(removeFromCart(id))
    }

    const handleClearCart = () => {
      const confirmClear = window.confirm(
        "Do you want to clear your cart items?"
      );

      if (confirmClear) {
        dispatch(clearCart());
        navigate('/');
      }
    };


    const handleUpdateQty = (item, quantity) => {
        if (quantity > 0) {
            dispatch(addToCart({ ...item, quantity }))
        }
    }

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    const totalItems = cartItems.reduce(
        (acc, item) => acc + item.quantity,
        0
    )

    return (
        <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute -top-40 -right-20 w-112.5 h-112.5 bg-orange-500/5 blur-[140px] rounded-full pointer-events-none"></div>
            <div className="absolute top-125 -left-40 w-100 h-100 bg-orange-500/4 blur-[140px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 relative">

                {/* Heading */}
                <div className="mb-10">

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm transition-colors mb-7"
                    >
                        <ArrowLeft size={17} />
                        Continue Shopping
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

                        <div>
                            <span className="inline-flex items-center gap-2 text-orange-400 text-xs font-semibold uppercase tracking-[2px] mb-3">
                                <ShoppingBag size={15} />
                                Your Shopping Bag
                            </span>

                            <h1 className="text-3xl sm:text-4xl font-bold">
                                Shopping Cart
                                <span className="text-orange-500">.</span>
                            </h1>

                            <p className="text-gray-500 text-sm mt-3">
                                Review your items and get ready to checkout.
                            </p>
                        </div>

                        {cartItems.length > 0 && (
                            <div className="text-gray-400 text-sm">
                                <span className="text-orange-400 font-semibold">
                                    {totalItems}
                                </span>{' '}
                                {totalItems === 1 ? 'item' : 'items'} in your cart
                            </div>
                        )}

                    </div>

                </div>

                {/* Empty Cart */}
                {cartItems.length === 0 ? (

                    <div className="bg-[#111114] border border-white/[0.07] rounded-3xl px-6 py-20 text-center">

                        <div className="w-20 h-20 bg-orange-500/10 border border-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <ShoppingCart size={35} className="text-orange-400" />
                        </div>

                        <h2 className="text-2xl font-bold text-white">
                            Your Cart is Empty
                        </h2>

                        <p className="text-gray-500 text-sm mt-3 max-w-sm mx-auto leading-6">
                            Looks like you haven't added anything to your cart yet. Explore our collection and find something you love.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl mt-8 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
                        >
                            <ShoppingBag size={18} />
                            Start Shopping
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                ) : (

                    /* Cart Content */
                    <div className="grid lg:grid-cols-3 gap-8 items-start">

                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">

                            {cartItems.map((item) => (

                                <div
                                    key={item.id}
                                    className="bg-[#111114] border border-white/[0.07] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:border-orange-500/20 transition-all duration-300"
                                >

                                    {/* Product Image */}
                                    <Link
                                        to={`/products/${item.id}`}
                                        className="w-full sm:w-36 h-40 sm:h-36 bg-[#18181b] rounded-xl overflow-hidden shrink-0"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-contain p-3 hover:scale-105 transition-transform duration-300"
                                        />
                                    </Link>

                                    {/* Product Information */}
                                    <div className="flex-1 flex flex-col justify-between">

                                        <div className="flex items-start justify-between gap-3">

                                            <div>
                                                <Link
                                                    to={`/products/${item.id}`}
                                                    className="text-white font-semibold text-lg hover:text-orange-400 transition-colors"
                                                >
                                                    {item.name}
                                                </Link>

                                                <p className="text-gray-500 text-md mt-2">
                                                    ₹ {item.price}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => handleRemove(item.id)}
                                                className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                                title="Remove item"
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                                            {/* Quantity */}
                                            <div className="flex items-center bg-[#09090b] border border-white/10 rounded-xl p-1">

                                                <button
                                                    onClick={() => handleUpdateQty(item, item.quantity - 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-orange-400 transition-colors"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={15} />
                                                </button>

                                                <span className="w-10 text-center text-sm font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => handleUpdateQty(item, item.quantity + 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-orange-400 transition-colors"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={15} />
                                                </button>

                                            </div>

                                            {/* Price */}
                                            <div className="text-right">
                                                <p className="text-gray-500 text-xs mb-1">
                                                    Subtotal
                                                </p>

                                                <p className="text-orange-400 font-bold text-lg">
                                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* Order Summary */}
                        <div className="lg:sticky lg:top-24">

                            <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 sm:p-7">

                                <h2 className="text-xl font-bold">
                                    Order Summary
                                </h2>

                                <p className="text-gray-500 text-sm mt-2">
                                    Your order details
                                </p>

                                <div className="space-y-4 mt-7">

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">
                                            Subtotal ({totalItems} items)
                                        </span>

                                        <span className="text-white font-medium">
                                            ₹{totalPrice.toLocaleString('en-IN')}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">
                                            Shipping
                                        </span>

                                        <span className="text-green-400 font-medium">
                                            Free
                                        </span>
                                    </div>

                                    <div className="border-t border-white/8 pt-5 flex items-center justify-between">
                                        <span className="text-white font-semibold">
                                            Total Amount
                                        </span>

                                        <span className="text-2xl font-bold text-orange-400">
                                            ₹{totalPrice.toLocaleString('en-IN')}
                                        </span>
                                    </div>

                                </div>

                                {/* Checkout */}
                                <button
                                    onClick={() => navigate('/checkout')}
                                    className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl mt-7 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 group"
                                >
                                    Proceed to Checkout
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>

                                <button
                                    onClick={handleClearCart}
                                    className="w-full flex items-center justify-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium mt-5 transition-colors cursor-pointer"
                                >
                                    <Eraser size={16} strokeWidth={1.8} />
                                    Clear Cart
                                </button>

                            </div>

                            {/* Benefits */}
                            <div className="mt-5 bg-[#111114] border border-white/[0.07] rounded-2xl p-5 space-y-4">

                                <div className="flex items-center gap-3">
                                    <Truck size={19} className="text-orange-400" />
                                    <span className="text-gray-400 text-sm">
                                        Free shipping on your order
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <ShieldCheck size={19} className="text-orange-400" />
                                    <span className="text-gray-400 text-sm">
                                        Secure checkout experience
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Package size={19} className="text-orange-400" />
                                    <span className="text-gray-400 text-sm">
                                        Quality products from T-Mart
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                )}

                {/* Bottom Note */}
                <div className="flex items-center justify-center gap-2 mt-12 text-gray-600 text-xs">
                    <ShieldCheck size={15} />
                    Your shopping experience is safe and secure.
                </div>

            </div>

        </div>
    )
}

export default Cart
