import React, { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { useSelector } from 'react-redux'
import {
    ShoppingCart,
    Store,
    UserRound,
    LogOut,
    Menu,
    X,
    LayoutDashboard,
    ShoppingBag,
    Package
} from 'lucide-react'

const Navbar = () => {

    const { user, logout } = useContext(AuthContext)
    const cartItems = useSelector((state) => state.cart.cartItems)
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const handleLogout = () => {
        logout()
        setMenuOpen(false)
        navigate('/login')
    }

    const navLinkStyle = ({ isActive }) =>
        `flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
            isActive
                ? 'text-orange-400'
                : 'text-gray-300 hover:text-orange-400'
        }`

    return (
        <nav className="sticky top-0 z-50 bg-[#0B0B0E] border-b border-orange-600/10">

            <div className="max-w-7xl mx-auto px-5 lg:px-8">

                <div className="h-19 flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="inline-flex items-center gap-2">
                            <ShoppingBag size={27} className="text-orange-500" />
                            <span className="text-2xl font-bold text-white tracking-tight">
                                T-<span className="text-orange-500">Mart</span>
                            </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">

                        <NavLink to="/shop" className={navLinkStyle}>
                            <Store size={19} strokeWidth={1.8} />
                            Shop
                        </NavLink>

                        <NavLink to="/cart" className={navLinkStyle}>
                            <ShoppingCart size={19} strokeWidth={1.8} />
                            Cart
                            <span className="text-xs font-semibold bg-orange-500/10 text-orange-400 px-2 py-1 rounded-full">
                                {cartItems.length}
                            </span>
                        </NavLink>

                        <NavLink to="/orders/my-orders" className={navLinkStyle}>
                            <Package size={19} strokeWidth={1.8} />
                            Orders
                        </NavLink>

                    </div>

                    {/* User Actions */}
                    <div className="hidden md:flex items-center gap-6">

                        {user ? (
                            <>
                                <Link
                                    to="/profile"
                                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-orange-400 transition"
                                >
                                    <UserRound size={18} />
                                    Hi, {user.name?.split(" ")[0]}
                                </Link>

                                {user.role === 'admin' && (
                                    <Link
                                        to="/admin"
                                        className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-orange-400 transition"
                                    >
                                        <LayoutDashboard size={17} />
                                        Admin
                                    </Link>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-600 transition cursor-pointer"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="px-6 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-all duration-300"
                            >
                                Login
                            </Link>
                        )}

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden p-2 text-gray-300 hover:text-orange-400 transition"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <div className="md:hidden border-t border-white/10 py-5">

                        <div className="flex flex-col gap-5">

                            <NavLink
                                to="/shop"
                                onClick={() => setMenuOpen(false)}
                                className={navLinkStyle}
                            >
                                <Store size={19} strokeWidth={1.8} />
                                Shop
                            </NavLink>

                            <NavLink
                                to="/cart"
                                onClick={() => setMenuOpen(false)}
                                className={navLinkStyle}
                            >
                                <ShoppingCart size={18} />
                                Cart ({cartItems.length})
                            </NavLink>

                            <NavLink
                                to="/orders/my-orders"
                                onClick={() => setMenuOpen(false)}
                                className={navLinkStyle}
                            >
                                <Package size={19} />
                                My Orders
                            </NavLink>

                            {user ? (
                                <>
                                    <NavLink
                                        to="/profile"
                                        onClick={() => setMenuOpen(false)}
                                        className={navLinkStyle}
                                    >
                                        <UserRound size={18} />
                                        Hi, {user.name}
                                    </NavLink>

                                    {user.role === 'admin' && (
                                        <NavLink
                                            to="/admin"
                                            onClick={() => setMenuOpen(false)}
                                            className={navLinkStyle}
                                        >
                                            <LayoutDashboard size={18} />
                                            Admin
                                        </NavLink>
                                    )}

                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-600 transition text-left cursor-pointer"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm font-semibold text-orange-400"
                                >
                                    Login
                                </Link>
                            )}

                        </div>

                    </div>
                )}

            </div>

        </nav>
    )
}

export default Navbar
