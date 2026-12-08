import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Mail, ShieldCheck, ShoppingBag } from 'lucide-react'

const VerifyEmail = () => {
    const [searchParams] = useSearchParams()
    const [email, setEmail] = useState(searchParams.get('email') || '')
    const [otp, setOtp] = useState('')
    const [message, setMessage] = useState(searchParams.get('message') || '')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const submit = async (path, body, onSuccess) => {
        setLoading(true)
        setMessage('')
        setError('')
        try {
            const res = await fetch((import.meta.env.VITE_API_URL || '') + `/api/auth/${path}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            const data = await res.json()

            if (!res.ok) throw new Error(data.message || 'Request failed')
                
            onSuccess(data)
        } catch (err) {
            setError(err.message || 'Could not complete the request. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleVerify = (event) => {
        event.preventDefault()
        submit('verify-email', { email, otp }, () => {
            navigate('/login', { state: { message: 'Email verified. Please sign in with your account.' } })
        })
    }

    const handleResend = () => {
        submit('resend-otp', { email }, (data) => setMessage(data.message))
    }

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-5 py-16 relative overflow-hidden">
            <div className="absolute -top-40 -right-20 w-112.5 h-112.5 bg-orange-500/8 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-40 -left-20 w-112.5 h-112.5 bg-orange-500/5 blur-[140px] rounded-full pointer-events-none" />
            <div className="relative w-full max-w-md">
                <div className="bg-[#111114] border border-white/8 rounded-3xl p-7 sm:p-10 shadow-2xl shadow-black/30">
                    <Link to="/" className="flex items-center justify-center gap-2.5 mb-9">
                        <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <ShoppingBag size={23} className="text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-tight">T-Mart<span className="text-orange-500">.</span></span>
                    </Link>

                    <div className="text-center mb-8">
                        <span className="inline-flex items-center gap-2 text-orange-400 text-xs font-semibold uppercase tracking-[2px] mb-4">
                            <ShieldCheck size={15} /> Email verification
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">Check your inbox<span className="text-orange-500">.</span></h1>
                        <p className="text-gray-500 text-sm mt-3">Enter the six-digit code we sent to your email. It expires in 5 minutes.</p>
                    </div>

                    <form onSubmit={handleVerify} className="space-y-5">
                        <div>
                            <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required className="w-full bg-[#09090b] border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="otp" className="block text-gray-300 text-sm font-medium mb-2">Verification code</label>
                            <input id="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="123456" required className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm tracking-[0.4em] text-center placeholder:text-gray-600 placeholder:tracking-[0.4em] outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all" />
                        </div>
                        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
                        {message && <p role="status" className="text-sm text-green-400">{message}</p>}
                        <button disabled={loading} type="submit" className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all group">
                            {loading ? 'Please wait…' : 'Verify email'}
                            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <button type="button" disabled={loading || !email} onClick={handleResend} className="text-orange-400 text-sm font-semibold hover:text-orange-300 disabled:opacity-50">Resend code</button>
                    </div>
                    <div className="text-center mt-8 pt-7 border-t border-white/[0.07]">
                        <p className="text-gray-500 text-sm">Already verified? <Link to="/login" className="text-orange-400 font-semibold hover:text-orange-300">Sign in</Link></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VerifyEmail
