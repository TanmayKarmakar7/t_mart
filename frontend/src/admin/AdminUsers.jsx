import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import {
    Users,
    Search,
    ShieldCheck,
    UserRound,
    Mail,
    RefreshCw,
    UsersRound,
    AlertCircle
} from 'lucide-react'

const AdminUsers = () => {
    const { user } = useContext(AuthContext)

    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchUsers = async () => {
        if (!user?.token) {
            setLoading(false)
            return
        }

        try {
            setLoading(true)
            setError('')

            const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/auth/users', {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            })

            const data = await res.json()

            if (res.ok) {
                setUsers(Array.isArray(data) ? data : [])
            } else {
                setError(data.message || 'Failed to load users.')
            }
        } catch (error) {
            console.error(error)
            setError('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [user?.token])

    const filteredUsers = useMemo(() => {
        return users.filter((item) => {
            const query = search.toLowerCase()

            return (
                item.name?.toLowerCase().includes(query) ||
                item.email?.toLowerCase().includes(query) ||
                item.role?.toLowerCase().includes(query)
            )
        })
    }, [users, search])

    const adminCount = users.filter(item => item.role === 'admin').length
    const customerCount = users.filter(item => item.role !== 'admin').length

    const getInitials = (name = '') => {
        return name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map(word => word[0])
            .join('')
            .toUpperCase()
    }

    return (
        <div className="min-h-screen bg-[#09090b] text-white px-4 sm:px-6 lg:px-8 py-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-2 text-orange-500 text-sm font-medium mb-2">
                            <Users size={16} />
                            Admin Management
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Manage Users
                        </h1>

                        <p className="text-gray-500 text-sm mt-2">
                            View and manage all registered users on your platform.
                        </p>
                    </div>

                    <button
                        onClick={fetchUsers}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-gray-300 hover:text-white hover:border-orange-500/40 transition disabled:opacity-50"
                    >
                        <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                        Refresh
                    </button>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                <Users size={21} />
                            </div>
                            <span className="text-xs text-gray-500">All accounts</span>
                        </div>

                        <h2 className="text-3xl font-bold mt-5">
                            {users.length}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Total Users</p>
                    </div>

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                                <ShieldCheck size={21} />
                            </div>
                            <span className="text-xs text-gray-500">Privileged access</span>
                        </div>

                        <h2 className="text-3xl font-bold mt-5">
                            {adminCount}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Administrators</p>
                    </div>

                    <div className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5">
                        <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                                <UserRound size={21} />
                            </div>
                            <span className="text-xs text-gray-500">Standard access</span>
                        </div>

                        <h2 className="text-3xl font-bold mt-5">
                            {customerCount}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Customers</p>
                    </div>

                </div>

                {/* Users Table */}
                <div className="bg-[#111114] border border-white/[0.07] rounded-2xl overflow-hidden">

                    <div className="p-5 sm:p-6 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                        <div>
                            <h2 className="text-lg font-semibold">All Users</h2>
                            <p className="text-sm text-gray-500 mt-1">
                                {filteredUsers.length} users found
                            </p>
                        </div>

                        <div className="relative w-full sm:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="text"
                                placeholder="Search by name, email or role..."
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
                            {[1, 2, 3, 4, 5].map((item) => (
                                <div key={item} className="flex items-center gap-4 animate-pulse">
                                    <div className="w-11 h-11 rounded-full bg-white/5" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-32 bg-white/5 rounded" />
                                        <div className="h-3 w-48 bg-white/5 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>

                    ) : filteredUsers.length === 0 ? (

                        <div className="py-20 text-center px-4">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/4 flex items-center justify-center text-gray-500 mb-4">
                                <UsersRound size={28} />
                            </div>

                            <h3 className="text-lg font-semibold">
                                {search ? 'No users found' : 'No users yet'}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                {search
                                    ? 'Try searching with a different name or email.'
                                    : 'Registered users will appear here.'}
                            </p>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-162.5">

                                <thead>
                                    <tr className="bg-[#18181b]/70 text-xs uppercase tracking-wider text-gray-500">
                                        <th className="px-6 py-4 font-medium">User</th>
                                        <th className="px-6 py-4 font-medium">Email Address</th>
                                        <th className="px-6 py-4 font-medium">Role</th>
                                        <th className="px-6 py-4 font-medium">Account</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-white/5">

                                    {filteredUsers.map((item) => (
                                        <tr
                                            key={item._id}
                                            className="hover:bg-white/2 transition"
                                        >

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-semibold">
                                                        {getInitials(item.name)}
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-medium text-white">
                                                            {item.name || 'Unnamed User'}
                                                        </p>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            ID: {item._id?.slice(-8) || 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                                    <Mail size={15} className="text-gray-600" />
                                                    {item.email}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                                                    item.role === 'admin'
                                                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                                }`}>
                                                    {item.role === 'admin' && <ShieldCheck size={13} />}
                                                    {item.role || 'user'}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-2 text-xs ${
                                                    item.isVerified
                                                        ? 'text-green-400'
                                                        : 'text-yellow-400'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                                        item.isVerified
                                                            ? 'bg-green-400'
                                                            : 'bg-yellow-400'
                                                    }`} />
                                                    {item.isVerified ? 'Verified' : 'Not verified'}
                                                </span>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>
                        </div>

                    )}

                    {!loading && filteredUsers.length > 0 && (
                        <div className="px-6 py-4 border-t border-white/[0.07] text-xs text-gray-500">
                            Showing {filteredUsers.length} of {users.length} users
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default AdminUsers