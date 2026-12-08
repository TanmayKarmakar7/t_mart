import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch((import.meta.env.VITE_API_URL || '') + "/api/products");
        const data = await response.json();
        setProducts(data.products.slice(0, 8));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="bg-[#09090b] min-h-screen text-white">
      {/* Hero Section */}

      <section className="relative overflow-hidden bg-[#0b0b0e]">
        {/* Background Effects */}
        <div className="absolute -top-40 -right-20 w-125 h-125 bg-orange-500/10 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-40 left-0 w-100 h-100 bg-orange-600/6 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="min-h-162.5 lg:min-h-187.5 max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 flex flex-col md:flex-row items-center gap-12 lg:gap-16 relative">
          {/* Left Content */}
          <div className="w-full md:w-1/2 flex flex-col items-start z-10">
            <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-7">
              <ShoppingBag size={16} />
              Your Everyday Shopping Destination
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-bold text-white leading-[1.12] tracking-tight">
              Shop Smarter.
              <span className="block text-orange-500 mt-2">Live Better.</span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-lg">
              Discover products you'll love, explore amazing collections, and
              enjoy a seamless shopping experience — all in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-5 mt-10">
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/20"
              >
                Start Shopping
                <ArrowRight
                  size={19}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-orange-400 font-medium transition-colors"
              >
                Explore Collection
                <ArrowRight size={17} />
              </Link>
            </div>

            {/* Small Highlights */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-12 pt-8 border-t border-white/10 w-full max-w-lg">
              <div>
                <h3 className="text-white font-bold text-xl">Quality</h3>
                <p className="text-gray-500 text-sm mt-1">Products</p>
              </div>

              <div className="w-px h-10 bg-white/10"></div>

              <div>
                <h3 className="text-white font-bold text-xl">Easy</h3>
                <p className="text-gray-500 text-sm mt-1">Shopping</p>
              </div>

              <div className="w-px h-10 bg-white/10"></div>

              <div>
                <h3 className="text-white font-bold text-xl">Secure</h3>
                <p className="text-gray-500 text-sm mt-1">Checkout</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="w-full md:w-1/2 relative flex items-center justify-center">
            {/* Decorative Circles */}
            <div className="absolute w-85 h-85 sm:w-112.5 sm:h-112.5 border border-orange-500/10 rounded-full"></div>
            <div className="absolute w-67.5 h-67.5 sm:w-90 sm:h-90 border border-orange-500/10 rounded-full"></div>

            {/* Main Shopping Icon */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-100 lg:h-100 rounded-full bg-linear-to-br from-orange-500/20 via-orange-500/5 to-transparent border border-orange-500/20 flex items-center justify-center shadow-[0_0_100px_rgba(249,115,22,0.08)]">
              <div className="absolute inset-5 rounded-full border border-white/5"></div>

              <ShoppingBag
                size={190}
                strokeWidth={1}
                className="text-orange-500 w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56 drop-shadow-[0_0_30px_rgba(249,115,22,0.25)]"
              />

              {/* Floating Shopping Badge */}
              <div className="absolute -top-2 right-5 sm:right-8 bg-[#18181b] border border-white/10 p-4 rounded-2xl shadow-xl">
                <ShoppingBag size={24} className="text-orange-400" />
              </div>

              <div className="absolute -bottom-3 left-0 sm:left-5 bg-[#18181b] border border-white/10 px-5 py-3 rounded-xl shadow-xl">
                <p className="text-white text-sm font-semibold">
                  Your Style, Your Choice
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Discover something new
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="flex items-center gap-4 p-5 bg-[#111114] border border-white/6 rounded-2xl hover:border-orange-500/30 transition-colors">
            <div className="bg-orange-500/10 text-orange-400 p-3 rounded-xl">
              <Truck size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-white">Fast Delivery</h3>
              <p className="text-sm text-gray-500 mt-1">
                Quick & reliable shipping
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#111114] border border-white/6 rounded-2xl hover:border-orange-500/30 transition-colors">
            <div className="bg-orange-500/10 text-orange-400 p-3 rounded-xl">
              <ShieldCheck size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-white">Secure Shopping</h3>
              <p className="text-sm text-gray-500 mt-1">
                Safe payment experience
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#111114] border border-white/6 rounded-2xl hover:border-orange-500/30 transition-colors">
            <div className="bg-orange-500/10 text-orange-400 p-3 rounded-xl">
              <ShoppingBag size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-white">Quality Products</h3>
              <p className="text-sm text-gray-500 mt-1">Products you'll love</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#111114] border border-white/6 rounded-2xl hover:border-orange-500/30 transition-colors">
            <div className="bg-orange-500/10 text-orange-400 p-3 rounded-xl">
              <Headphones size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-white">Customer Support</h3>
              <p className="text-sm text-gray-500 mt-1">We're here to help</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Our Collection
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Featured Products
            </h2>

            <p className="text-gray-400 mt-3">
              Handpicked products just for you.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition-colors"
          >
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-[#111114] border border-white/6 rounded-2xl p-4 animate-pulse"
              >
                <div className="bg-[#222226] rounded-xl h-56"></div>
                <div className="bg-[#222226] rounded h-4 w-3/4 mt-5"></div>
                <div className="bg-[#222226] rounded h-4 w-1/2 mt-3"></div>
                <div className="bg-[#222226] rounded h-10 mt-5"></div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#111114] border border-white/6 rounded-2xl">
            <ShoppingBag size={40} className="mx-auto text-gray-600" />
            <h3 className="text-xl font-semibold text-white mt-4">
              No Products Found
            </h3>
            <p className="text-gray-500 mt-2">
              Check back later for new arrivals.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
