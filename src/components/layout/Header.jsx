import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../store/useStore';
import { ShoppingCart, Sun, Moon, Hotel, Search, MapPin, Calendar, Users, LogOut } from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import DatePicker from '../ui/DatePicker';

const Header = () => {
    const { theme, toggleTheme, cart, toggleCart, setSearchParams, isAuthenticated, logout, user } = useStore();
    const { scrollY } = useScroll();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [showSearch, setShowSearch] = useState(false);

    const [localParams, setLocalParams] = useState({
        term: '',
        dates: { start: null, end: null },
        guests: 2
    });

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
            setShowSearch(latest > 400);
        });
    }, [scrollY]);

    const handleSearch = () => {
        setSearchParams({
            term: localParams.term,
            checkIn: localParams.dates.start,
            checkOut: localParams.dates.end,
            guests: localParams.guests
        });
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
            ${isScrolled ? 'py-3' : 'py-4'}
            `}
        >
            <div className={`absolute inset-0 -z-10 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                ${isScrolled
                    ? 'bg-gradient-to-b from-glass-bg via-glass-bg via-65% to-transparent backdrop-blur-[var(--backdrop-blur)] [mask-image:linear-gradient(to_bottom,black_0%,black_75%,transparent_100%)]'
                    : 'bg-gradient-to-b from-black/40 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black_0%,black_70%,transparent_100%)]'}
            `} />
            <div className="container flex justify-between items-center gap-4 max-w-[1400px] mx-auto px-8">
                {/* Logo Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        navigate('/');
                    }}
                    className={`flex items-center gap-3 cursor-pointer shrink-0 w-[160px]
    transition-all duration-300 font-bold text-2xl tracking-tight font-sans
    ${isScrolled ? 'text-text-primary' : 'text-white'}`}
                >
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 6 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center
        transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
        ${isScrolled
                            ? 'bg-text-primary text-bg-primary shadow-sm'
                            : 'bg-white text-black shadow-lg'}`}
                        style={{
                            boxShadow: isScrolled
                                ? '0 4px 12px rgba(0,0,0,0.08)'
                                : '0 10px 28px rgba(255,255,255,0.18)'
                        }}
                    >
                        <Hotel size={22} strokeWidth={2.5} />
                    </motion.div>

                    <motion.span
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 }}
                    >
                        HotelBook
                    </motion.span>
                </motion.div>


                {/* Centered Smart Search Bar */}
                <div className="flex-1 flex justify-center">
                    <AnimatePresence>
                        {showSearch && (
                            <motion.div
                                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                className="w-full max-w-[700px] relative"
                            >
                                {/* Outer shadow container - creates the elevated border effect */}
                                <div className={`absolute inset-0 rounded-full ${theme === 'light'
                                    ? 'bg-gradient-to-b from-gray-200 to-gray-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)]'
                                    : 'bg-gradient-to-b from-gray-700 to-gray-800 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
                                    }`}></div>

                                {/* Main search bar - inset from border */}
                                <div className={`relative flex items-center gap-4 py-2 pl-6 pr-1.5 rounded-full m-[3px] backdrop-blur-[20px] backdrop-saturate-150
                    ${theme === 'light'
                                        ? 'bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]'
                                        : 'bg-bg-card shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)]'}`}
                                >
                                    <div className="flex-1 flex items-center gap-3">
                                        <MapPin size={16} className={`shrink-0 ${theme === 'light' ? 'text-gray-600' : 'text-text-secondary'}`} />
                                        <input
                                            placeholder="Where to?"
                                            value={localParams.term}
                                            onChange={(e) => {
                                                const newParams = { ...localParams, term: e.target.value };
                                                setLocalParams(newParams);
                                                setSearchParams(newParams);
                                            }}
                                            className={`border-none bg-transparent outline-none w-full text-[0.95rem] font-medium font-sans placeholder:font-normal
                            ${theme === 'light' ? 'text-gray-900 placeholder:text-gray-400' : 'text-text-primary placeholder:text-gray-500'}`}
                                        />
                                    </div>
                                    <div className={`w-px h-6 ${theme === 'light' ? 'bg-gray-200' : 'bg-border'}`}></div>
                                    <div className="w-[180px]">
                                        <DatePicker
                                            selected={localParams.dates}
                                            onChange={(dates) => setLocalParams({ ...localParams, dates })}
                                            theme={theme}
                                            placeholder="Add dates"
                                        />
                                    </div>
                                    <motion.button
                                        onClick={handleSearch}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`w-[42px] h-[42px] rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 border-none
                        ${theme === 'light'
                                                ? 'bg-gray-900 text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]'
                                                : 'bg-text-primary text-bg-primary shadow-[0_2px_8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)]'}`}
                                    >
                                        <Search size={18} strokeWidth={2.5} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Actions Section */}
                <div className="flex gap-3 items-center justify-end min-w-[200px]">
                    <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={toggleTheme}
                        className={`w-11 h-11 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 backdrop-blur-[10px] relative overflow-hidden
                        ${isScrolled
                                ? (theme === 'light' ? 'bg-black/5 border border-black/10 shadow-sm text-text-primary' : 'bg-transparent border border-border text-text-primary')
                                : (theme === 'light' ? 'bg-white/15 border border-white/25 text-white shadow-[0_4px_16px_rgba(255,255,255,0.1)]' : 'bg-white/10 border border-white/15 text-white shadow-[0_4px_16px_rgba(0,0,0,0.2)]')}`}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={theme}
                                initial={{ y: 20, opacity: 0, rotate: -180 }}
                                animate={{ y: 0, opacity: 1, rotate: 0 }}
                                exit={{ y: -20, opacity: 0, rotate: 180 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {theme === 'light' ? <Moon size={20} strokeWidth={1.5} /> : <Sun size={20} strokeWidth={1.5} />}
                            </motion.div>
                        </AnimatePresence>
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleCart(true)}
                        className={`relative w-11 h-11 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300
                        ${isScrolled
                                ? 'bg-text-primary text-bg-primary shadow-[0_4px_15px_rgba(0,0,0,0.1)]'
                                : (theme === 'light'
                                    ? 'bg-white/95 text-black border border-white/40 shadow-[0_8px_24px_rgba(255,255,255,0.2)] backdrop-blur-[10px]'
                                    : 'bg-white/90 text-black border border-white/20 shadow-[0_8px_24px_rgba(255,255,255,0.15)] backdrop-blur-[10px]')}`}
                    >
                        <ShoppingCart size={20} strokeWidth={2} />
                        <AnimatePresence>
                            {cart.length > 0 && (
                                <motion.span
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 180 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                                    className="absolute top-0 right-0 bg-[#FF4444] border-2 border-white w-3 h-3 rounded-full shadow-[0_2px_8px_rgba(255,68,68,0.5)]"
                                />
                            )}
                        </AnimatePresence>
                    </motion.button>

                    {/* Auth Buttons */}
                    {isAuthenticated ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative ml-2"
                        >
                            <motion.button
                                onClick={logout}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex items-center gap-3 pr-4 pl-2 py-2 border rounded-[30px] cursor-pointer backdrop-blur-[10px]
                                ${isScrolled
                                        ? 'bg-white/10 border-white/20 text-text-primary'
                                        : 'bg-white/20 border-white/20 text-white'}`}
                            >
                                <img
                                    src={user?.avatar}
                                    alt="User"
                                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                />
                                <span className="text-sm font-semibold">{user?.name.split(' ')[0]}</span>
                                <LogOut size={16} />
                            </motion.button>
                        </motion.div>
                    ) : (
                        <div className="flex gap-3 ml-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/signin')}
                                className={`px-5 py-2.5 bg-transparent rounded-[30px] text-sm font-semibold cursor-pointer font-sans backdrop-blur-[4px]
                                ${isScrolled ? 'border border-border text-text-primary' : 'border border-white/30 text-white'}`}
                            >
                                Sign In
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/signup')}
                                className={`px-5 py-2.5 rounded-[30px] text-sm font-semibold cursor-pointer font-sans shadow-[0_4px_15px_rgba(0,0,0,0.1)] border-none
                                ${isScrolled ? 'bg-text-primary text-bg-primary' : 'bg-white text-black'}`}
                            >
                                Sign Up
                            </motion.button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;