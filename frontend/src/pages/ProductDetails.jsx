import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {
    ShoppingBag,
    ShoppingCart,
    Star,
    ArrowLeft,
    Minus,
    Plus,
    ShieldCheck,
    Truck,
    Package,
    RefreshCw
} from 'lucide-react'
import { addToCart } from '../redux/cartSlice.js'

const ProductDetails = () => {

    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState(1)

    const dispatch = useDispatch()

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/products/${id}`)
                const data = await res.json()
                if (res.ok) {
                    setProduct(data.product)
                } else {
                    console.error('Failed to fetch product:', data.message)
                    alert(data.message)
                }

            } catch (error) {
                console.error('Error fetching product:', error)
                alert('Failed to fetch product details. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProduct()
    }, [id])

    const handleAddToCart = () => {
        if (product && product.stock > 0) {
            dispatch(addToCart({
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            }))

            alert('Product added to cart!')
        }
    }

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin mx-auto"></div>
                    <p className="text-gray-500 text-sm mt-4">
                        Loading product...
                    </p>
                </div>
            </div>
        )
    }

    // Product not found
    if (!product) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-5">
                <div className="text-center">
                    <Package size={45} className="text-gray-600 mx-auto mb-4" />

                    <h2 className="text-2xl font-bold text-white">
                        Product Not Found
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Sorry, we couldn't find this product.
                    </p>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 mt-6 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                    >
                        <ArrowLeft size={17} />
                        Back to Products
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-112.5 h-112.5 bg-orange-500/4 blur-[140px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14 relative">

                {/* Back Button */}
                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm transition-colors mb-9"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                {/* Product Details */}
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                    {/* Product Image */}
                    <div className="relative bg-[#111114] border border-white/[0.07] rounded-3xl overflow-hidden">

                        {/* Category */}
                        <span className="absolute top-5 left-5 z-10 bg-black/70 border border-white/10 text-orange-400 text-xs font-semibold px-4 py-2 rounded-full capitalize">
                            {product.category}
                        </span>

                        {/* Stock */}
                        <span className={`absolute top-5 right-5 z-10 text-xs font-semibold px-4 py-2 rounded-full border ${
                            product.stock > 0
                                ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                : 'bg-red-500/10 border-red-500/20 text-red-400'
                        }`}>
                            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>

                        <div className="h-87.5 sm:h-120 flex items-center justify-center">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                    </div>

                    {/* Product Information */}
                    <div className="lg:py-4">

                        <p className="text-orange-500 text-xs font-semibold uppercase tracking-[2px] mb-4">
                            T-Mart Collection
                        </p>

                        {/* Name */}
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                            {product.name}
                            <span className="text-orange-500">.</span>
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mt-5">

                            <div className="flex items-center gap-1 text-orange-400">
                                <Star size={18} fill="currentColor" />

                                <span className="font-semibold text-sm">
                                    {Number(product.rating || 0).toFixed(1)}
                                </span>
                            </div>

                            <span className="text-gray-600 text-sm">
                                ({product.numReviews || 0} reviews)
                            </span>

                        </div>

                        {/* Price */}
                        <div className="mt-7 py-7 border-y border-white/8">

                            <p className="text-gray-500 text-sm mb-2">
                                Price
                            </p>

                            <span className="text-3xl sm:text-4xl font-bold text-orange-400">
                                ₹{product.price?.toLocaleString('en-IN')}
                            </span>

                        </div>

                        {/* Description */}
                        <div className="mt-7">

                            <h3 className="text-white font-semibold mb-3">
                                Product Description
                            </h3>

                            <p className="text-gray-400 text-sm leading-7">
                                {product.description}
                            </p>

                        </div>

                        {/* Stock Information */}
                        <div className="flex items-center gap-2 mt-6 text-sm">

                            <Package size={17} className="text-orange-400" />

                            <span className="text-gray-400">
                                {product.stock > 0
                                    ? `${product.stock} items available`
                                    : 'Currently unavailable'}
                            </span>

                        </div>

                        {/* Quantity Selector */}
                        {product.stock > 0 && (
                            <div className="mt-8">

                                <p className="text-gray-300 text-sm font-medium mb-3">
                                    Quantity
                                </p>

                                <div className="inline-flex items-center bg-[#111114] border border-white/10 rounded-xl p-1">

                                    <button
                                        type="button"
                                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                        disabled={quantity <= 1}
                                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-orange-400 disabled:opacity-30 transition"
                                    >
                                        <Minus size={17} />
                                    </button>

                                    <span className="w-12 text-center font-semibold text-white">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                                        disabled={quantity >= product.stock}
                                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-orange-400 disabled:opacity-30 transition"
                                    >
                                        <Plus size={17} />
                                    </button>

                                </div>

                            </div>
                        )}

                        {/* Add to Cart */}
                        <div className="flex flex-col sm:flex-row gap-3 mt-8">

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={product.stock <= 0}
                                className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
                            >
                                <ShoppingCart size={19} />

                                {product.stock > 0
                                    ? 'Add to Cart'
                                    : 'Out of Stock'}
                            </button>

                            <Link
                                to="/products"
                                className="flex items-center justify-center gap-2 border border-white/10 hover:border-orange-500/40 text-gray-300 hover:text-orange-400 font-semibold py-4 px-6 rounded-xl transition-all"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                        {/* Benefits */}
                        <div className="grid grid-cols-3 gap-3 mt-9 pt-7 border-t border-white/8">

                            <div className="text-center">
                                <Truck size={21} className="text-orange-400 mx-auto mb-2" />
                                <p className="text-gray-400 text-xs">
                                    Fast Delivery
                                </p>
                            </div>

                            <div className="text-center">
                                <ShieldCheck size={21} className="text-orange-400 mx-auto mb-2" />
                                <p className="text-gray-400 text-xs">
                                    Secure Shopping
                                </p>
                            </div>

                            <div className="text-center">
                                <RefreshCw size={21} className="text-orange-400 mx-auto mb-2" />
                                <p className="text-gray-400 text-xs">
                                    Easy Returns
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ProductDetails
