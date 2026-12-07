
import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../layouts/authLayout";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log("Register Data:", formData);
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Sign up to get started with your shopping journey."
        >
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                    </label>

                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400">
                        <User size={18} className="text-gray-400" />

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Email Address
                    </label>

                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400">
                        <Mail size={18} className="text-gray-400" />

                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Password
                    </label>

                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400">
                        <Lock size={18} className="text-gray-400" />

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={6}
                            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-gray-400 hover:text-gray-700"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Confirm Password
                    </label>

                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400">
                        <Lock size={18} className="text-gray-400" />

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                        />
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-[#171513] py-3.5 font-semibold text-white transition hover:bg-orange-500"
                >
                    Create Account
                </button>

                <p className="pt-2 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link to="/login" className="font-bold text-orange-500 hover:text-orange-600">
                        Sign In
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Register;
