import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { Mail, Lock, User, Github, ChevronLeft } from 'lucide-react';

const AuthPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, theme } = useStore();

    // Determine initial mode based on path
    const isSignUpInitial = location.pathname.includes('signup');
    const [isSignUp, setIsSignUp] = useState(isSignUpInitial);
    const [isLoading, setIsLoading] = useState(false);

    // Form states
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    useEffect(() => {
        setIsSignUp(location.pathname.includes('signup'));
    }, [location.pathname]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        setTimeout(() => {
            login({
                name: isSignUp ? formData.name : 'Demo User',
                email: formData.email,
                avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop&q=80'
            });
            setIsLoading(false);
            navigate('/');
        }, 1500);
    };

    const handleGoogleAuth = () => {
        setIsLoading(true);
        setTimeout(() => {
            login({
                name: 'Google User',
                email: 'google@example.com',
                avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIq8dJ...' // Placeholder
            });
            setIsLoading(false);
            navigate('/');
        }, 1000);
    };

    return (
        <div className="min-h-screen grid grid-cols-12 overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] font-[var(--font-family)]">

            {/* Left Side - Visuals (Hidden on mobile) */}
            <motion.div
                className="hidden lg:block col-span-7 relative overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80)' }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />

                {/* Content over Image */}
                <div className="relative h-full flex flex-col justify-between p-16 text-white z-10">
                    <div className="w-full">{/* Top spacer */}</div>

                    <div className="max-w-2xl">
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-6xl font-extrabold leading-[1.1] mb-6 drop-shadow-lg"
                        >
                            Experience Luxury <br /> Like Never Before.
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-lg text-white/90 leading-relaxed max-w-lg"
                        >
                            Join thousands of travelers who have found their perfect getaway with HotelBook. Curated stays, exclusive deals, and unforgettable memories.
                        </motion.p>
                    </div>
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <div className="col-span-12 lg:col-span-5 flex flex-col justify-center items-center p-6 sm:p-12 relative w-full h-full">

                {/* Back Button - Fixed Positioning within relative container */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute top-6 left-6 sm:top-8 sm:left-8 z-20"
                >
                    <Link
                        to="/"
                        className={`group w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md shadow-sm hover:shadow-md border ${theme === 'light'
                                ? 'bg-white/80 hover:bg-white border-gray-200'
                                : 'bg-gray-800/80 hover:bg-gray-800 border-gray-700'
                            }`}
                        aria-label="Go back home"
                    >
                        <ChevronLeft
                            size={22}
                            className={`transition-colors ${theme === 'light' ? 'text-gray-600 group-hover:text-gray-900' : 'text-gray-400 group-hover:text-white'
                                }`}
                        />
                    </Link>
                </motion.div>

                <div className="w-full max-w-[420px] mx-auto z-10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-2 tracking-tight">
                            {isSignUp ? 'Create an account' : 'Welcome back'}
                        </h2>
                        <p className="text-[var(--text-secondary)]">
                            {isSignUp
                                ? 'Start your journey with us today.'
                                : 'Enter your details to access your account.'}
                        </p>
                    </div>

                    <form onSubmit={handleEmailAuth} className="flex flex-col gap-5">
                        <AnimatePresence mode='wait'>
                            {isSignUp && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                    animate={{ opacity: 1, height: 'auto', marginBottom: 0 }}
                                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="relative group">
                                        <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-[var(--accent)] transition-colors" />
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Full Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required={isSignUp}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] outline-none transition-all duration-200"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="relative group">
                            <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-[var(--accent)] transition-colors" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] outline-none transition-all duration-200"
                            />
                        </div>

                        <div className="relative group">
                            <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-[var(--accent)] transition-colors" />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] outline-none transition-all duration-200"
                            />
                        </div>

                        {!isSignUp && (
                            <div className="flex justify-end">
                                <a href="#" className="text-sm font-semibold text-[var(--accent)] hover:underline">Forgot password?</a>
                            </div>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            disabled={isLoading}
                            type="submit"
                            className="w-full py-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center mt-2 relative overflow-hidden"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-2 border-[var(--bg-primary)] border-t-transparent rounded-full animate-spin" />
                            ) : (
                                isSignUp ? 'Create Account' : 'Sign In'
                            )}
                        </motion.button>
                    </form>

                    <div className="flex items-center gap-4 my-8">
                        <div className="flex-1 h-px bg-[var(--border)]" />
                        <span className="text-sm text-[var(--text-secondary)] font-medium">Or continue with</span>
                        <div className="flex-1 h-px bg-[var(--border)]" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <motion.button
                            onClick={handleGoogleAuth}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-[var(--border)] hover:bg-[var(--bg-secondary)] transition-colors"
                        >
                            <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                                <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                                    <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z" />
                                    <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z" />
                                    <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.734 49.669 -21.484 48.949 L -21.484 45.859 L -21.484 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z" />
                                    <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.799 L -6.734 42.379 C -8.804 40.449 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z" />
                                </g>
                            </svg>
                            <span className="font-medium">Google</span>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-[var(--border)] hover:bg-[var(--bg-secondary)] transition-colors"
                        >
                            <Github size={20} />
                            <span className="font-medium">GitHub</span>
                        </motion.button>
                    </div>

                    <p className="mt-8 text-center text-[var(--text-secondary)]">
                        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <button
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                const newPath = !isSignUp ? '/signup' : '/signin';
                                navigate(newPath);
                            }}
                            className="font-bold text-[var(--accent)] hover:underline ml-1"
                        >
                            {isSignUp ? 'Sign In' : 'Sign Up'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
