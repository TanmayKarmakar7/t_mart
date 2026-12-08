import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    ShoppingBag,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck
} from 'lucide-react'

const Register = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            })

            const data = await res.json()

            if (res.ok) {
                navigate(`/verify-email?email=${encodeURIComponent(data.email || email)}`)
            }
            else {
                alert(data.message)
            }

        } catch (err) {
            console.error(err)
            alert('Registration failed. Please try again.')
        }
    }

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-5 py-16 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute -top-40 -right-20 w-112.5 h-112.5 bg-orange-500/8 blur-[140px] rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-40 -left-20 w-112.5 h-112.5 bg-orange-500/5 blur-[140px] rounded-full pointer-events-none"></div>

            {/* Register Card */}
            <div className="relative w-full max-w-md">

                <div className="bg-[#111114] border border-white/8 rounded-3xl p-7 sm:p-10 shadow-2xl shadow-black/30">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2.5 mb-9"
                    >
                        <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <ShoppingBag size={23} className="text-white" />
                        </div>

                        <span className="text-2xl font-bold text-white tracking-tight">
                            T-Mart<span className="text-orange-500">.</span>
                        </span>
                    </Link>

                    {/* Heading */}
                    <div className="text-center mb-8">

                        <span className="inline-flex items-center gap-2 text-orange-400 text-xs font-semibold uppercase tracking-[2px] mb-4">
                            <ShieldCheck size={15} />
                            Join Our Community
                        </span>

                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            Create Account
                            <span className="text-orange-500">.</span>
                        </h1>

                        <p className="text-gray-500 text-sm mt-3">
                            Create your account and start shopping with us.
                        </p>

                    </div>

                    {/* Register Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-gray-300 text-sm font-medium mb-2"
                            >
                                Full Name
                            </label>

                            <div className="relative">

                                <User
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                    className="w-full bg-[#09090b] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                                />

                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-gray-300 text-sm font-medium mb-2"
                            >
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className="w-full bg-[#09090b] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                                />

                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-gray-300 text-sm font-medium mb-2"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <Lock
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    required
                                    className="w-full bg-[#09090b] border border-white/10 rounded-xl pl-12 pr-12 py-3.5 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-400 transition-colors"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>

                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 group mt-7"
                        >
                            Create Account
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="text-center mt-8 pt-7 border-t border-white/[0.07]">

                        <p className="text-gray-500 text-sm">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-orange-400 font-semibold hover:text-orange-300 transition-colors"
                            >
                                Sign In
                            </Link>
                        </p>

                    </div>

                </div>

                {/* Bottom Text */}
                <p className="text-center text-gray-600 text-xs mt-6">
                    © 2026 T-Mart Store. All rights reserved.
                </p>

            </div>

        </div>
    )
}

export default Register
