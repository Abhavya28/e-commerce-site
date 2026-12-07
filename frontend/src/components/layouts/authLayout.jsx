
import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen bg-[#f8f7f4] lg:grid lg:grid-cols-2">

            {/* Left Side - Branding */}
            <div className="relative hidden overflow-hidden bg-[#171513] p-12 text-white lg:flex lg:flex-col lg:justify-between">

                <Link to="/" className="flex items-center gap-3">
                    <ShoppingBag size={30} />
                    <span className="text-2xl font-bold tracking-wide">
                        ShopSphere
                    </span>
                </Link>

                <div className="relative z-10 max-w-lg">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-orange-400">
                        Discover Your Style
                    </p>

                    <h1 className="text-5xl font-bold leading-tight xl:text-6xl">
                        Shopping made
                        <span className="text-orange-400"> simple.</span>
                    </h1>

                    <p className="mt-6 max-w-md leading-7 text-gray-400">
                        Discover products you'll love. Explore new
                        collections and enjoy a seamless shopping experience.
                    </p>
                </div>

                <p className="text-sm text-gray-500">
                    © 2026 ShopSphere. All rights reserved.
                </p>

                <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
            </div>

            {/* Right Side - Form */}
            <div className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
                <div className="w-full max-w-md">

                    <Link to="/" className="mb-10 inline-block text-2xl font-bold text-[#171513] lg:hidden">
                        ShopSphere<span className="text-orange-500">.</span>
                    </Link>

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">
                            {title}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {subtitle}
                        </p>
                    </div>

                    {children}

                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
