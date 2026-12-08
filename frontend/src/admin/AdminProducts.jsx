import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import {
    Package,
    Search,
    RefreshCw,
    Trash2,
    IndianRupee,
    Boxes,
    AlertTriangle,
    ShoppingBag,
    Plus,
    AlertCircle,
    Pencil
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const AdminProducts = () => {

    const { user } = useContext(AuthContext)
    const navigate = useNavigate()

    const [products, setProducts] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [deletingId, setDeletingId] = useState(null)
    const [error, setError] = useState('')

    const fetchProducts = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/products')
            const data = await res.json()

            if (res.ok) {
                setProducts(Array.isArray(data.products) ? data.products : [])
            } else {
                setError(data.message || 'Failed to load products.')
            }

        } catch (error) {
            console.error(error)
            setError('Something went wrong while loading products.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    const handleDelete = async (id) => {

        if (!window.confirm('Are you sure you want to delete this product?')) {
            return
        }

        try {
            setDeletingId(id)

            const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            })

            const data = await res.json().catch(() => ({}))

            if (res.ok) {
                setProducts(prev => prev.filter(p => p._id !== id))
            } else {
                alert(data.message || 'Failed to delete product.')
            }

        } catch (error) {
            console.error(error)
            alert('Something went wrong while deleting the product.')
        } finally {
            setDeletingId(null)
        }
    }

    const filteredProducts = useMemo(() => {
        const query = search.toLowerCase()

        return products.filter(product =>
            product.name?.toLowerCase().includes(query) ||
            product.category?.toLowerCase().includes(query)
        )
    }, [products, search])

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0), 0
    )

    const lowStock = products.filter(
        product => Number(product.stock) > 0 && Number(product.stock) <= 5
    ).length

    const outOfStock = products.filter(
        product => Number(product.stock) <= 0
    ).length

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price || 0)
    }

    return (
        <div className="min-h-screen bg-[#09090b] text-white px-4 sm:px-6 lg:px-8 py-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-2 text-orange-500 text-sm font-medium mb-2">
                            <Package size={16} />
                            Admin Management
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Manage Products
                        </h1>

                        <p className="text-gray-500 text-sm mt-2">
                            Manage your store inventory and product listings.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <button
                            onClick={fetchProducts}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-gray-300 hover:text-white hover:border-orange-500/40 transition disabled:opacity-50"
                        >
                            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                            Refresh
                        </button>

                        <button
                            onClick={() => navigate('/admin/add-product')}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition"
                        >
                            <Plus size={17} />
                            Add Product
                        </button>

                    </div>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                            <ShoppingBag size={21} />
                        </div>
                        <h2 className="text-3xl font-bold mt-5">{products.length}</h2>
                        <p className="text-sm text-gray-500 mt-1">Total Products</p>
                    </div>

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                            <Boxes size={21} />
                        </div>
                        <h2 className="text-3xl font-bold mt-5">{totalStock}</h2>
                        <p className="text-sm text-gray-500 mt-1">Total Stock Units</p>
                    </div>

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="w-11 h-11 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center">
                            <AlertTriangle size={21} />
                        </div>
                        <h2 className="text-3xl font-bold mt-5">{lowStock}</h2>
                        <p className="text-sm text-gray-500 mt-1">Low Stock Products</p>
                    </div>

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="w-11 h-11 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                            <Package size={21} />
                        </div>
                        <h2 className="text-3xl font-bold mt-5">{outOfStock}</h2>
                        <p className="text-sm text-gray-500 mt-1">Out of Stock</p>
                    </div>

                </div>

                {/* Products Table */}
                <div className="bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden">

                    <div className="p-5 sm:p-6 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                        <div>
                            <h2 className="text-lg font-semibold">All Products</h2>
                            <p className="text-sm text-gray-500 mt-1">
                                {filteredProducts.length} products found
                            </p>
                        </div>

                        <div className="relative w-full sm:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-[#09090b] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-600 outline-none focus:border-orange-500/50 transition"
                            />
                        </div>

                    </div>

                    {error && (
                        <div className="m-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    {loading ? (

                        <div className="p-6 space-y-5">
                            {[1, 2, 3, 4, 5].map(item => (
                                <div key={item} className="flex items-center gap-4 animate-pulse">
                                    <div className="w-14 h-14 rounded-xl bg-white/5" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-40 bg-white/5 rounded" />
                                        <div className="h-3 w-24 bg-white/5 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>

                    ) : filteredProducts.length === 0 ? (

                        <div className="py-20 text-center px-4">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/4 flex items-center justify-center text-gray-500 mb-4">
                                <Package size={28} />
                            </div>

                            <h3 className="text-lg font-semibold">
                                {search ? 'No products found' : 'No products yet'}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                {search
                                    ? 'Try searching with a different product name or category.'
                                    : 'Your store products will appear here.'}
                            </p>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-275 table-auto text-left">

                                <thead>
                                    <tr className="bg-[#18181b]/70 text-xs uppercase tracking-wider text-gray-500">
                                        <th className="px-6 py-4 font-medium">Product</th>
                                        <th className="px-6 py-4 font-medium">Category</th>
                                        <th className="px-6 py-4 font-medium">Price</th>
                                        <th className="px-6 py-4 font-medium">Stock</th>
                                        <th className="px-6 py-4 font-medium">Status</th>
                                        <th className="px-6 py-4 font-medium text-right">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-white/5">

                                    {filteredProducts.map(product => {

                                        const stock = Number(product.stock || 0)

                                        return (
                                            <tr
                                                key={product._id}
                                                className="hover:bg-white/2 transition"
                                            >

                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="w-12 h-12 rounded-xl object-cover bg-[#18181b] border border-white/10"
                                                        />

                                                        <div>
                                                            <p className="text-sm font-medium text-white max-w-50 truncate">
                                                                {product.name}
                                                            </p>
                                                            <p className="text-xs text-gray-500 mt-1">
                                                                ID: {product._id}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="text-sm text-gray-400">
                                                        {product.category || 'Uncategorized'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="text-sm font-semibold text-white">
                                                        {formatPrice(product.price)}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="text-sm text-gray-300">
                                                        {stock}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                                                        stock <= 0
                                                            ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                                            : stock <= 5
                                                                ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                                                : 'bg-green-500/10 text-green-400 border border-green-500/20'
                                                    }`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${
                                                            stock <= 0
                                                                ? 'bg-red-400'
                                                                : stock <= 5
                                                                    ? 'bg-yellow-400'
                                                                    : 'bg-green-400'
                                                        }`} />
                                                        {stock <= 0
                                                            ? 'Out of Stock'
                                                            : stock <= 5
                                                                ? 'Low Stock'
                                                                : 'In Stock'}
                                                    </span>
                                                </td>

                                                
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-end gap-2">

                                                        <button
                                                            onClick={() => navigate(`/admin/edit-product/${product._id}`)}
                                                            className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-orange-400 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/10 transition text-xs font-medium"
                                                        >
                                                            <Pencil size={15} />
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() => handleDelete(product._id)}
                                                            disabled={deletingId === product._id}
                                                            className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/10 transition text-xs font-medium disabled:opacity-50"
                                                        >
                                                            <Trash2 size={15} />
                                                            {deletingId === product._id ? 'Deleting...' : 'Delete'}
                                                        </button>

                                                    </div>
                                                </td>


                                            </tr>
                                        )
                                    })}

                                </tbody>

                            </table>
                        </div>

                    )}

                    {!loading && filteredProducts.length > 0 && (
                        <div className="px-6 py-4 border-t border-white/[0.07] text-xs text-gray-500">
                            Showing {filteredProducts.length} of {products.length} products
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default AdminProducts