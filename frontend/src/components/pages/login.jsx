
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../layouts/authLayout";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", formData);
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Enter your details to access your account."
        >
            <form onSubmit={handleSubmit} className="space-y-5">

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
                            className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-semibold text-gray-700">
                            Password
                        </label>

                        <Link to="/forgot-password" className="text-xs font-semibold text-orange-500 hover:text-orange-600">
                            Forgot Password?
                        </Link>
                    </div>

                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400">
                        <Lock size={18} className="text-gray-400" />

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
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

                {/* Remember Me */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="remember"
                        className="accent-orange-500"
                    />
                    <label htmlFor="remember" className="text-sm text-gray-500">
                        Remember me
                    </label>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full rounded-xl bg-[#171513] py-3.5 font-semibold text-white transition hover:bg-orange-500"
                >
                    Sign In
                </button>

                <p className="pt-3 text-center text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/register" className="font-bold text-orange-500 hover:text-orange-600">
                        Create Account
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Login;
