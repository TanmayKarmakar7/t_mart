import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import {
    ShoppingBag,
    RefreshCw,
    Search,
    Package,
    Clock,
    CheckCircle,
    Truck,
    XCircle,
    AlertCircle,
    IndianRupee,
    ChevronDown
} from 'lucide-react'

const AdminOrders = () => {

    const { user } = useContext(AuthContext)

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [filterStatus, setFilterStatus] = useState('All')
    const [updatingId, setUpdatingId] = useState(null)

    const fetchOrders = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/orders', {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            })

            const data = await res.json()
            if (!res.ok) {
                throw new Error(data.message || 'Failed to fetch orders')
            }

            setOrders(Array.isArray(data.orders) ? data.orders : [])

        } catch (error) {
            console.error(error)
            setError(error.message || 'Something went wrong while loading orders.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (user?.token) {
            fetchOrders()
        }
    }, [user?.token])

    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id)

            const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/orders/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({ status })
            })

            const data = await res.json().catch(() => ({}))

            if (res.ok) {
                setOrders(prev =>
                    prev.map(order =>
                        order._id === id ? { ...order, status } : order
                    )
                )
            } else {
                alert(data.message || 'Failed to update order status.')
            }

        } catch (error) {
            console.error(error)
            alert('Something went wrong while updating the order.')
        } finally {
            setUpdatingId(null)
        }
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price || 0)
    }

    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
            case 'shipped':
                return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
            case 'delivered':
                return 'bg-green-500/10 text-green-400 border-green-500/20'
            case 'cancelled':
                return 'bg-red-500/10 text-red-400 border-red-500/20'
            default:
                return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
        }
    }

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const matchesSearch =
                order._id?.toLowerCase().includes(search.toLowerCase()) ||
                order.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
                order.address?.fullName?.toLowerCase().includes(search.toLowerCase()) ||
                order.items?.some(item =>
                    (item.productId?.name || item.name || '').toLowerCase().includes(search.toLowerCase())
                )

            const matchesStatus =
                filterStatus === 'All' ||
                order.status?.toLowerCase() === filterStatus.toLowerCase()

            return matchesSearch && matchesStatus
        })
    }, [orders, search, filterStatus])

    const totalRevenue = orders.reduce(
        (total, order) =>
            order.status?.toLowerCase() !== 'cancelled'
                ? total + Number(order.totalAmount || 0)
                : total,
        0
    )

    const pendingOrders = orders.filter(
        order => order.status?.toLowerCase() === 'pending'
    ).length

    const deliveredOrders = orders.filter(
        order => order.status?.toLowerCase() === 'delivered'
    ).length

    const cancelledOrders = orders.filter(
        order => order.status?.toLowerCase() === 'cancelled'
    ).length

    const statusOptions = [
        'Pending',
        'Shipped',
        'Delivered',
        'Cancelled'
    ]

    return (
        <div className="min-h-screen bg-[#09090b] px-4 py-6 text-white sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-500">
                            <ShoppingBag size={16} />
                            Admin Management
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Manage Orders
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Track customer orders and manage their delivery status.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#18181b] px-4 py-2.5 text-sm text-gray-300 transition hover:border-orange-500/40 hover:text-white disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? 'animate-spin' : ''}
                        />
                        Refresh
                    </button>

                </div>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

                    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-4 sm:p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                            <ShoppingBag size={21} />
                        </div>
                        <div><h2 className="text-2xl font-bold">{orders.length}</h2><p className="mt-0.5 text-sm text-gray-500">Total Orders</p></div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-4 sm:p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                            <Clock size={21} />
                        </div>
                        <div><h2 className="text-2xl font-bold">{pendingOrders}</h2><p className="mt-0.5 text-sm text-gray-500">Pending Orders</p></div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-4 sm:p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                            <CheckCircle size={21} />
                        </div>
                        <div><h2 className="text-2xl font-bold">{deliveredOrders}</h2><p className="mt-0.5 text-sm text-gray-500">Delivered Orders</p></div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-4 sm:p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                            <IndianRupee size={21} />
                        </div>
                        <div><h2 className="text-xl font-bold sm:text-2xl">
                            {formatPrice(totalRevenue)}
                        </h2><p className="mt-0.5 text-sm text-gray-500">
                            Order Value (Excl. Cancelled)
                        </p></div>
                    </div>

                </div>

                {/* Orders Table */}
                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111114]">

                    {/* Search and Filter */}
                    <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] p-5 sm:p-6 lg:flex-row lg:items-center">

                        <div>
                            <h2 className="text-lg font-semibold">All Orders</h2>
                            <p className="mt-1 text-sm text-gray-500">
                                {filteredOrders.length} orders found
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="text"
                                    placeholder="Search order or customer..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-[#09090b] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50 sm:w-72"
                                />
                            </div>

                            <div className="relative">
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-2.5 pr-10 text-sm text-gray-300 outline-none focus:border-orange-500/50 sm:w-44"
                                >
                                    <option value="All">All Status</option>
                                    {statusOptions.map(status => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    size={16}
                                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />
                            </div>

                        </div>

                    </div>

                    {/* Error */}
                    {error && (
                        <div className="m-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (

                        <div className="space-y-5 p-6">
                            {[1, 2, 3, 4, 5].map(item => (
                                <div
                                    key={item}
                                    className="flex animate-pulse items-center gap-4"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-white/5" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-40 rounded bg-white/5" />
                                        <div className="h-3 w-24 rounded bg-white/5" />
                                    </div>
                                </div>
                            ))}
                        </div>

                    ) : filteredOrders.length === 0 ? (

                        <div className="px-4 py-20 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-gray-500">
                                <Package size={28} />
                            </div>

                            <h3 className="text-lg font-semibold">
                                {search || filterStatus !== 'All'
                                    ? 'No orders found'
                                    : 'No orders yet'}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {search || filterStatus !== 'All'
                                    ? 'Try changing your search or status filter.'
                                    : 'Customer orders will appear here.'}
                            </p>
                        </div>

                    ) : (

                        <div className="max-h-[65vh] overflow-auto overscroll-contain">
                            <table className="w-full min-w-275 table-auto text-left">

                                <thead>
                                    <tr className="bg-[#18181b] text-xs uppercase tracking-wider text-gray-500">
                                        <th className="sticky top-0 z-10 min-w-44 bg-[#18181b] px-4 py-4 font-medium">Order ID</th>
                                        <th className="sticky top-0 z-10 min-w-48 bg-[#18181b] px-4 py-4 font-medium">Customer</th>
                                        <th className="sticky top-0 z-10 min-w-32 bg-[#18181b] px-4 py-4 font-medium">Date</th>
                                        <th className="sticky top-0 z-10 min-w-64 bg-[#18181b] px-4 py-4 font-medium">Items</th>
                                        <th className="sticky top-0 z-10 min-w-32 bg-[#18181b] px-4 py-4 font-medium">Total</th>
                                        <th className="sticky top-0 z-10 min-w-32 bg-[#18181b] px-4 py-4 font-medium">Status</th>
                                        <th className="sticky top-0 z-10 min-w-44 bg-[#18181b] px-4 py-4 font-medium">Update Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-white/5">

                                    {filteredOrders.map(order => (

                                        <tr
                                            key={order._id}
                                            className="transition hover:bg-white/2"
                                        >

                                            {/* Order ID */}
                                            <td className="px-4 py-4">
                                                <p className="text-sm font-semibold text-white">
                                                    # {order._id}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-500 break-all">
                                                    {order.paymentId}
                                                </p>
                                            </td>

                                            {/* Customer */}
                                            <td className="px-4 py-4">
                                                <p className="text-sm font-medium text-gray-200">
                                                    {order.user?.name || order.address?.fullName || 'Customer'}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {order.user?.email || order.address?.phoneNumber || 'N/A'}
                                                </p>
                                            </td>

                                            {/* Date */}
                                            <td className="px-4 py-4">
                                                <span className="whitespace-nowrap text-sm text-gray-400">
                                                    {formatDate(order.createdAt || order.updatedAt)}
                                                </span>
                                            </td>

                                            {/* Items */}
                                            <td className="px-4 py-4">
                                                <div className="space-y-2">
                                                    {order.items?.map((item, index) => (
                                                        <div
                                                            key={item._id || index}
                                                            className="flex max-w-64 items-center gap-3"
                                                        >
                                                            {item.productId?.image ? (
                                                                <img
                                                                    src={item.productId.image}
                                                                    alt={item.productId.name || item.name || 'Product'}
                                                                    className="h-11 w-11 shrink-0 rounded-lg border border-white/10 bg-white/5 object-cover"
                                                                    loading="lazy"
                                                                />
                                                            ) : (
                                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-500">
                                                                    <Package size={17} />
                                                                </div>
                                                            )}
                                                            <span className="min-w-0 text-sm text-gray-300">
                                                                <span className="block truncate" title={item.productId?.name || item.name || 'Product'}>
                                                                    {item.productId?.name || item.name || 'Product'}
                                                                </span>
                                                                <span className="text-xs text-gray-500">× {item.quantity}</span>
                                                            </span>
                                                        </div>
                                                    ))}

                                                    {!order.items?.length && (
                                                        <span className="text-sm text-gray-500">No items</span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Total */}
                                            <td className="px-4 py-4">
                                                <span className="whitespace-nowrap text-sm font-semibold text-white">
                                                    {formatPrice(order.totalAmount)}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-4 py-4">
                                                <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${getStatusStyle(order.status)}`}>
                                                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                    {order.status || 'Pending'}
                                                </span>
                                            </td>

                                            {/* Update Status */}
                                            <td className="px-4 py-4">
                                                <div className="relative w-40">
                                                    <select
                                                        value={order.status || 'Pending'}
                                                        onChange={(e) => updateStatus(order._id, e.target.value)}
                                                        disabled={updatingId === order._id}
                                                        className="w-full appearance-none rounded-lg border border-white/10 bg-[#18181b] px-3 py-2 pr-8 text-xs text-gray-300 outline-none transition focus:border-orange-500/50 disabled:opacity-50"
                                                    >
                                                        {statusOptions.map(status => (
                                                            <option key={status} value={status}>
                                                                {status}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <ChevronDown
                                                        size={14}
                                                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                                    />
                                                </div>

                                                {updatingId === order._id && (
                                                    <p className="mt-2 text-xs text-orange-400">
                                                        Updating...
                                                    </p>
                                                )}
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>
                        </div>

                    )}

                    {!loading && filteredOrders.length > 0 && (
                        <div className="border-t border-white/[0.07] px-6 py-4 text-xs text-gray-500">
                            Showing {filteredOrders.length} of {orders.length} orders
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default AdminOrders
