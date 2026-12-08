import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Home,
    Building2,
    Map,
    Hash,
    Save,
    LoaderCircle,
    ShieldCheck,
    ArrowLeft,
    CheckCircle2,
    AlertCircle
} from 'lucide-react'

const Profile = () => {

    const { user, login } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        address: {
            fullname: '',
            landmark: '',
            village: '',
            post: '',
            district: '',
            state: '',
            pinCode: '',
            phoneNumber: ''
        }
    })

    // Fetch profile
    useEffect(() => {

        const fetchProfile = async () => {

            if (!user?.token) {
                setError('Please log in to view your profile.')
                setLoading(false)
                return
            }

            try {
                const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/auth/profile', {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                })

                const data = await res.json()

                if (res.ok) {
                    const userData = data.user

                    setProfile({
                        name: userData.name || '',
                        email: userData.email || '',
                        phoneNumber: userData.phoneNumber || '',
                        address: {
                            fullname: userData.address?.fullname || '',
                            landmark: userData.address?.landmark || '',
                            village: userData.address?.village || '',
                            post: userData.address?.post || '',
                            district: userData.address?.district || '',
                            state: userData.address?.state || '',
                            pinCode: userData.address?.pinCode || '',
                            phoneNumber: userData.address?.phoneNumber || ''
                        }
                    })

                } else {
                    setError(data.message || 'Failed to load profile.')
                }

            } catch (err) {
                console.error('Profile fetch error:', err)
                setError('Something went wrong. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()

    }, [user?.token])


    // Handle personal information
    const handleProfileChange = (e) => {
        const { name, value } = e.target

        setProfile(prev => ({
            ...prev,
            [name]: value
        }))
    }


    // Handle address information
    const handleAddressChange = (e) => {
        const { name, value } = e.target

        setProfile(prev => ({
            ...prev,
            address: {
                ...prev.address,
                [name]: value
            }
        }))
    }


    // Save profile
    const handleSubmit = async (e) => {
        e.preventDefault()

        setMessage('')
        setError('')

        if (!profile.name.trim()) {
            setError('Please enter your name.')
            return
        }

        if (profile.phoneNumber && !/^[0-9]{10}$/.test(profile.phoneNumber)) {
            setError('Please enter a valid 10-digit phone number.')
            return
        }

        if (
            profile.address.phoneNumber &&
            !/^[0-9]{10}$/.test(profile.address.phoneNumber)
        ) {
            setError('Please enter a valid 10-digit address phone number.')
            return
        }

        if (
            profile.address.pinCode &&
            !/^[0-9]{6}$/.test(profile.address.pinCode)
        ) {
            setError('Please enter a valid 6-digit PIN code.')
            return
        }

        try {
            setSaving(true)

            const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api/auth/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    name: profile.name,
                    phoneNumber: profile.phoneNumber,
                    address: profile.address
                })
            })

            const data = await res.json()

            if (res.ok) {
                const updatedUser = data.user

                // Keep the navbar and other screens in sync with the saved profile.
                login({ ...user, ...updatedUser, token: user.token })

                setProfile(prev => ({
                    ...prev,
                    name: updatedUser.name || '',
                    phoneNumber: updatedUser.phoneNumber || '',
                    address: {
                        ...prev.address,
                        ...(updatedUser.address || {})
                    }
                }))

                setMessage('Your profile has been updated successfully!')
            } else {
                setError(data.message || 'Failed to update profile.')
            }

        } catch (err) {
            console.error('Profile update error:', err)
            setError('Something went wrong. Please try again.')
        } finally {
            setSaving(false)
        }
    }


    // Reusable input classes
    const inputClass = `
        w-full bg-[#18181b] border border-white/[0.08]
        rounded-xl px-4 py-3.5 text-sm text-white
        placeholder:text-gray-600 outline-none
        focus:border-orange-500/60 focus:ring-2
        focus:ring-orange-500/10 transition-all
    `

    const labelClass = 'block text-sm text-gray-300 font-medium mb-2'


    // Loading
    if (loading) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-white">
                <div className="flex items-center gap-3 text-gray-400">
                    <LoaderCircle size={22} className="animate-spin text-orange-500" />
                    Loading your profile...
                </div>
            </div>
        )
    }


    // Error / not logged in
    if (error && !profile.name && !user?.token) {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-5">
                <div className="bg-[#111114] border border-white/[0.07] rounded-3xl p-8 max-w-md w-full text-center">
                    <UserRound size={40} className="text-orange-500 mx-auto mb-5" />
                    <h2 className="text-2xl font-bold text-white mb-3">
                        Login Required
                    </h2>
                    <p className="text-gray-400 text-sm mb-7">
                        Please log in to view and manage your profile.
                    </p>
                    <Link
                        to="/login"
                        className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-xl transition"
                    >
                        Login Now
                    </Link>
                </div>
            </div>
        )
    }


    return (
        <main className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">

            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-87.5 bg-orange-500/[0.07] blur-[130px] rounded-full pointer-events-none" />

            <div className="relative max-w-5xl mx-auto px-5 sm:px-8 py-12 md:py-16">

                {/* Header */}
                <div className="mb-10">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-400 text-sm mb-8 transition"
                    >
                        <ArrowLeft size={17} />
                        Back to Home
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                        <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                            <UserRound size={30} className="text-orange-500" />
                        </div>

                        <div>
                            <p className="text-orange-400 text-sm font-medium mb-2">
                                Account Settings
                            </p>

                            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                                My <span className="text-orange-500">Profile.</span>
                            </h1>

                            <p className="text-gray-400 text-sm mt-2">
                                Manage your personal information and delivery address.
                            </p>
                        </div>

                    </div>

                </div>


                {/* Notifications */}
                {message && (
                    <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl p-4 mb-6 text-sm">
                        <CheckCircle2 size={19} />
                        {message}
                    </div>
                )}

                {error && (
                    <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 mb-6 text-sm">
                        <AlertCircle size={19} />
                        {error}
                    </div>
                )}


                <form onSubmit={handleSubmit} className="space-y-7">

                    {/* Personal Information */}
                    <section className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5 sm:p-8">

                        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-white/[0.07]">

                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                <UserRound size={21} className="text-orange-500" />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Personal Information
                                </h2>
                                <p className="text-gray-500 text-xs mt-1">
                                    Your basic account details
                                </p>
                            </div>

                        </div>


                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div>
                                <label className={labelClass}>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your full name"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Email Address</label>
                                <div className="relative">
                                    <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="email"
                                        value={profile.email}
                                        readOnly
                                        className={`${inputClass} pl-11 opacity-60 cursor-not-allowed`}
                                    />
                                </div>
                                <p className="text-xs text-gray-600 mt-2">
                                    Email address cannot be changed here.
                                </p>
                            </div>

                            <div className="sm:col-span-2">
                                <label className={labelClass}>Phone Number</label>
                                <div className="relative">
                                    <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        value={profile.phoneNumber}
                                        onChange={handleProfileChange}
                                        placeholder="Enter your 10-digit phone number"
                                        maxLength={10}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                        </div>

                    </section>


                    {/* Saved Address */}
                    <section className="bg-[#111114] border border-white/[0.07] rounded-2xl p-5 sm:p-8">

                        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-white/[0.07]">

                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                <MapPin size={21} className="text-orange-500" />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Saved Delivery Address
                                </h2>
                                <p className="text-gray-500 text-xs mt-1">
                                    Save your address for faster checkout
                                </p>
                            </div>

                        </div>


                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div className="sm:col-span-2">
                                <label className={labelClass}>Full Name</label>
                                <input
                                    type="text"
                                    name="fullname"
                                    value={profile.address.fullname}
                                    onChange={handleAddressChange}
                                    placeholder="Enter receiver's full name"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Landmark</label>
                                <div className="relative">
                                    <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="landmark"
                                        value={profile.address.landmark}
                                        onChange={handleAddressChange}
                                        placeholder="Nearby landmark"
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Village / Town</label>
                                <div className="relative">
                                    <Home size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="village"
                                        value={profile.address.village}
                                        onChange={handleAddressChange}
                                        placeholder="Village or town"
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Post Office</label>
                                <input
                                    type="text"
                                    name="post"
                                    value={profile.address.post}
                                    onChange={handleAddressChange}
                                    placeholder="Post office"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>District</label>
                                <div className="relative">
                                    <Building2 size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="district"
                                        value={profile.address.district}
                                        onChange={handleAddressChange}
                                        placeholder="Enter district"
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>State</label>
                                <div className="relative">
                                    <Map size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="state"
                                        value={profile.address.state}
                                        onChange={handleAddressChange}
                                        placeholder="Enter state"
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>PIN Code</label>
                                <div className="relative">
                                    <Hash size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        name="pinCode"
                                        value={profile.address.pinCode}
                                        onChange={handleAddressChange}
                                        placeholder="6-digit PIN code"
                                        maxLength={6}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-2">
                                <label className={labelClass}>Delivery Phone Number</label>
                                <div className="relative">
                                    <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        value={profile.address.phoneNumber}
                                        onChange={handleAddressChange}
                                        placeholder="10-digit delivery contact number"
                                        maxLength={10}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                        </div>

                    </section>


                    {/* Save Button */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-5 bg-[#111114] border border-white/[0.07] rounded-2xl p-5 sm:px-8">

                        <div className="flex items-center gap-3">
                            <ShieldCheck size={23} className="text-orange-500 shrink-0" />
                            <p className="text-xs text-gray-400">
                                Your personal information is securely saved to your account.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/10"
                        >
                            {saving ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Save Changes
                                </>
                            )}
                        </button>

                    </div>

                </form>

            </div>

        </main>
    )
}

export default Profile
