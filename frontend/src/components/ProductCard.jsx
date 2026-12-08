import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Star, ArrowUpRight } from 'lucide-react'

const ProductCard = ({ product }) => {

    return (
        <div className="group bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1">

            {/* Product Image */}
            <Link
                to={`/products/${product._id}`}
                className="relative block bg-[#18181b] overflow-hidden"
            >
                <div className="h-60 flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>

                {/* Category */}
                <span className="absolute top-4 left-4 bg-black/70 border border-white/10 text-orange-400 text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                    {product.category}
                </span>

                {/* Stock Status */}
                <span className={`absolute top-4 right-4 text-xs font-medium px-3 py-1.5 rounded-full ${
                    product.stock > 0
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>

                {/* View Icon */}
                <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-black/70 border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight size={18} />
                </div>
            </Link>

            {/* Product Details */}
            <div className="p-5">

                {/* Name */}
                <Link to={`/products/${product._id}`}>
                    <h3 className="text-white font-semibold text-lg truncate group-hover:text-orange-400 transition-colors">
                        {product.name}
                    </h3>
                </Link>

                {/* Description */}
                <p className="text-gray-500 text-sm mt-2 leading-relaxed line-clamp-2 min-h-10">
                    {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-4">
                    <div className="flex items-center gap-1 text-orange-400">
                        <Star size={15} fill="currentColor" />
                        <span className="text-sm font-semibold">
                            {Number(product.rating || 0).toFixed(1)}
                        </span>
                    </div>

                    <span className="text-gray-600 text-xs">
                        ({product.numReviews || 0} reviews)
                    </span>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-white/[0.07]">

                    <div>
                        <p className="text-gray-500 text-xs mb-1">Price</p>
                        <span className="text-xl font-bold text-orange-400">
                            ₹{product.price?.toLocaleString('en-IN')}
                        </span>
                    </div>

                    <Link
                        to={`/products/${product._id}`}
                        className={`flex items-center justify-center gap-2 mt-5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                            product.stock > 0
                                ? 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg hover:shadow-orange-500/20'
                                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        }`}
                        onClick={e => {
                            if (product.stock <= 0) e.preventDefault()
                        }}
                    >
                        <ShoppingCart size={16} />
                        {product.stock > 0 ? 'View Product' : 'Unavailable'}
                    </Link>

                </div>
            </div>
        </div>
    )
}

export default ProductCard
