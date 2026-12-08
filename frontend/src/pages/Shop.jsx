import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { ShoppingBag, PackageSearch } from 'lucide-react'

const Shop = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const getAllProducts = async () => {
            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/products`)
                const data = await res.json()

                if (res.ok) {
                    setProducts(data.products)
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

        getAllProducts()
    }, [])

    return (
        <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-orange-500/[0.07] blur-[120px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 md:py-20">

                {/* Page Header */}
                <div className="mb-12 md:mb-16">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/[0.07] text-orange-400 text-sm font-medium mb-6">
                        <ShoppingBag size={16} />
                        Explore Our Collection
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

                        <div>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                                Discover Our
                                <span className="text-orange-500"> Products.</span>
                            </h1>

                            <p className="text-gray-400 mt-4 text-sm sm:text-base max-w-xl leading-relaxed">
                                Find everything you need in one place. Explore our collection
                                of quality products at great prices.
                            </p>
                        </div>

                        {!loading && (
                            <div className="text-sm text-gray-400">
                                <span className="text-white font-semibold text-lg">
                                    {products.length}
                                </span>
                                {' '}Products Available
                            </div>
                        )}

                    </div>

                    <div className="w-full h-px bg-white/[0.07] mt-10" />

                </div>

                {/* Products Section */}
                <div>

                    {loading ? (

                        /* Loading Skeleton */
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                                <div
                                    key={item}
                                    className="bg-[#111114] border border-white/[0.07] rounded-2xl p-3 animate-pulse"
                                >
                                    <div className="h-60 bg-[#202024] rounded-xl mb-5" />

                                    <div className="h-4 bg-[#202024] rounded w-3/4 mb-3" />
                                    <div className="h-3 bg-[#202024] rounded w-1/2 mb-5" />

                                    <div className="flex justify-between items-center">
                                        <div className="h-5 bg-[#202024] rounded w-1/4" />
                                        <div className="h-9 bg-[#202024] rounded-lg w-1/3" />
                                    </div>
                                </div>
                            ))}
                        </div>

                    ) : products.length > 0 ? (

                        <>
                            <div className="flex items-center justify-between mb-7">
                                <h2 className="text-xl sm:text-2xl font-semibold">
                                    All Products
                                </h2>

                                <span className="text-xs sm:text-sm text-gray-500">
                                    Showing {products.length} items
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product._id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        </>

                    ) : (

                        /* Empty Products State */
                        <div className="min-h-87.5 flex flex-col items-center justify-center text-center bg-[#111114] border border-white/[0.07] rounded-3xl px-6 py-12">

                            <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                                <PackageSearch size={36} className="text-orange-500" />
                            </div>

                            <h2 className="text-2xl font-semibold mb-3">
                                No Products Found
                            </h2>

                            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                                We couldn't find any products right now.
                                Please check back later for new arrivals.
                            </p>

                        </div>

                    )}

                </div>

                {/* Bottom Note */}
                {!loading && products.length > 0 && (
                    <div className="mt-16 pt-8 border-t border-white/[0.07] text-center">
                        <p className="text-sm text-gray-500">
                            You're viewing our complete collection.
                            <span className="text-orange-400"> Happy Shopping!</span>
                        </p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default Shop