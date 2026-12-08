import React, { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
    ShoppingBag,
    Package,
    Users,
    IndianRupee,
    ShieldCheck,
    TrendingUp,
    RefreshCw,
    LayoutDashboard,
    ArrowUpRight,
    ClipboardList,
    UserRound,
    PlusCircle
} from 'lucide-react'

const AdminDashboard = () => {

    const { user } = useContext(AuthContext)
    const navigate = useNavigate()

    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/')
            return
        }

        const fetchStats = async () => {
            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/analytics', {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                })

                const data = await res.json()

                if (res.ok) {
                    setStats(data)
                } else {
                    if (res.status === 401) {
                        navigate('/login')
                        return
                    }

                    setStats({
                        totalOrders: 0,
                        totalProducts: 0,
                        totalUsers: 0,
                        totalEarnings: 0
                    })
                }

            } catch (error) {
                console.error('Error fetching analytics:', error)

                setStats({
                    totalOrders: 0,
                    totalProducts: 0,
                    totalUsers: 0,
                    totalEarnings: 0
                })

            } finally {
                setLoading(false)
            }
        }

        fetchStats()

    }, [user, navigate])


    const formatNumber = (value) => {
        return new Intl.NumberFormat('en-IN').format(value || 0)
    }

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(value || 0)
    }


    const statCards = [
        {
            title: 'Total Orders',
            value: formatNumber(stats?.totalOrders),
            icon: ShoppingBag,
            description: 'Orders received',
            iconBg: 'bg-orange-500/10',
            iconColor: 'text-orange-500'
        },
        {
            title: 'Total Products',
            value: formatNumber(stats?.totalProducts),
            icon: Package,
            description: 'Products in store',
            iconBg: 'bg-blue-500/10',
            iconColor: 'text-blue-400'
        },
        {
            title: 'Total Users',
            value: formatNumber(stats?.totalUsers),
            icon: Users,
            description: 'Registered customers',
            iconBg: 'bg-purple-500/10',
            iconColor: 'text-purple-400'
        },
        {
            title: 'Total Earnings',
            value: formatCurrency(stats?.totalEarnings),
            icon: IndianRupee,
            description: 'Total store earnings',
            iconBg: 'bg-green-500/10',
            iconColor: 'text-green-400'
        }
    ]


    return (
        <main className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-125 h-87.5 bg-orange-500/6 blur-[130px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16">

                {/* Dashboard Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">

                    <div>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/[0.07] text-orange-400 text-sm font-medium mb-5">
                            <ShieldCheck size={16} />
                            Administrator Panel
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                            Welcome Back,
                            <span className="text-orange-500"> {user?.name || 'Admin'}.</span>
                        </h1>

                        <p className="text-gray-400 text-sm sm:text-base mt-3">
                            Here's what's happening with your T-Mart store today.
                        </p>

                    </div>

                    <div className="flex items-center gap-3 bg-[#111114] border border-white/[0.07] rounded-xl px-4 py-3 w-fit">

                        <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                            <ShieldCheck size={20} className="text-orange-500" />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                {user?.name || 'Admin'}
                            </p>
                            <p className="text-xs text-gray-500">
                                Store Administrator
                            </p>
                        </div>

                    </div>

                </div>


                {/* Section Heading */}
                <div className="flex items-center justify-between mb-6">

                    <div>
                        <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
                            <LayoutDashboard size={22} className="text-orange-500" />
                            Store Overview
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Your store performance at a glance.
                        </p>
                    </div>

                    {!loading && (
                        <button
                            onClick={() => window.location.reload()}
                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-orange-400 transition"
                        >
                            <RefreshCw size={16} />
                            <span className="hidden sm:inline">Refresh</span>
                        </button>
                    )}

                </div>


                {/* Statistics Cards */}
                {loading ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="bg-[#111114] border border-white/[0.07] rounded-2xl p-6 animate-pulse"
                            >
                                <div className="flex justify-between mb-8">
                                    <div className="w-12 h-12 bg-[#202024] rounded-xl" />
                                    <div className="w-8 h-8 bg-[#202024] rounded-lg" />
                                </div>

                                <div className="h-4 w-28 bg-[#202024] rounded mb-4" />
                                <div className="h-8 w-36 bg-[#202024] rounded mb-3" />
                                <div className="h-3 w-32 bg-[#202024] rounded" />
                            </div>
                        ))}

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                        {statCards.map((card) => {
                            const Icon = card.icon

                            return (
                                <div
                                    key={card.title}
                                    className="group bg-[#111114] border border-white/[0.07] hover:border-orange-500/30 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                                >

                                    <div className="flex items-center justify-between mb-7">

                                        <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                                            <Icon size={23} className={card.iconColor} />
                                        </div>

                                        <div className="w-9 h-9 rounded-lg bg-white/3 flex items-center justify-center group-hover:bg-orange-500/10 transition">
                                            <ArrowUpRight
                                                size={18}
                                                className="text-gray-500 group-hover:text-orange-400 transition"
                                            />
                                        </div>

                                    </div>

                                    <p className="text-gray-400 text-sm font-medium mb-2">
                                        {card.title}
                                    </p>

                                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight wrap-break-word">
                                        {card.value}
                                    </h3>

                                    <p className="text-xs text-gray-500 mt-3 flex items-center gap-2">
                                        <TrendingUp size={14} className="text-orange-500" />
                                        {card.description}
                                    </p>

                                </div>
                            )
                        })}

                    </div>

                )}

               
                {/* Quick Navigation */}
                <div className="mt-12">

                    <div className="mb-6">
                        <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
                            <LayoutDashboard size={22} className="text-orange-500" />
                            Quick Navigation
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Quickly access and manage different sections of your store.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                        {[
                            {
                                title: 'Manage Users',
                                description: 'View and manage registered customers.',
                                icon: UserRound,
                                path: '/admin/users',
                                color: 'text-purple-400',
                                bg: 'bg-purple-500/10'
                            },
                            {
                                title: 'Manage Products',
                                description: 'View, edit and delete store products.',
                                icon: Package,
                                path: '/admin/products',
                                color: 'text-blue-400',
                                bg: 'bg-blue-500/10'
                            },
                            {
                                title: 'Add Product',
                                description: 'Add new products to your store.',
                                icon: PlusCircle,
                                path: '/admin/add-product',
                                color: 'text-orange-400',
                                bg: 'bg-orange-500/10'
                            },
                            {
                                title: 'Manage Orders',
                                description: 'Track orders and update delivery status.',
                                icon: ClipboardList,
                                path: '/admin/orders',
                                color: 'text-green-400',
                                bg: 'bg-green-500/10'
                            }
                        ].map((item) => {
                            const Icon = item.icon

                            return (
                                <button
                                    key={item.title}
                                    onClick={() => navigate(item.path)}
                                    className="group text-left bg-[#111114] border border-white/[0.07] hover:border-orange-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                                >

                                    <div className="flex items-center justify-between mb-6">

                                        <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                                            <Icon size={23} className={item.color} />
                                        </div>

                                        <div className="w-9 h-9 rounded-lg bg-white/3 flex items-center justify-center group-hover:bg-orange-500/10 transition">
                                            <ArrowUpRight
                                                size={18}
                                                className="text-gray-500 group-hover:text-orange-400 transition"
                                            />
                                        </div>

                                    </div>

                                    <h3 className="text-base font-semibold text-white group-hover:text-orange-400 transition">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                                        {item.description}
                                    </p>

                                </button>
                            )
                        })}

                    </div>

                </div>


                {/* Bottom Information */}
                {!loading && (
                    <div className="mt-10 bg-[#111114] border border-white/[0.07] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">

                        <div className="w-12 h-12 shrink-0 rounded-xl bg-orange-500/10 flex items-center justify-center">
                            <TrendingUp size={23} className="text-orange-500" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-1">
                                Your Store at a Glance
                            </h3>

                            <p className="text-sm text-gray-400 leading-relaxed">
                                Manage your products, monitor orders, and keep track
                                of your customers from your T-Mart administration panel.
                            </p>
                        </div>

                    </div>
                )}

                {/* Footer */}
                <div className="mt-12 pt-6 border-t border-white/[0.07] text-center">
                    <p className="text-xs text-gray-600">
                        © 2026 T-Mart Store. Admin Dashboard.
                    </p>
                </div>

            </div>

        </main>
    )
}

export default AdminDashboard