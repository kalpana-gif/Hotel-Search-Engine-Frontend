import React, { useRef, useEffect, useState } from 'react';
import DatePicker from '../ui/DatePicker';
import useStore from '../../store/useStore';
import { allHotels } from '../../lib/hotels';
import {
    Search,
    MapPin,
    Calendar,
    Users,
    Sparkles,
    Building2,
    ArrowRight,
    Star,
    Award,
    Globe,
    ChevronRight
} from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

const GrokSearchIcon = ({ className }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <circle
            cx="11"
            cy="11"
            r="7"
            stroke="currentColor"
            strokeWidth="2.5"
        />
        <line
            x1="16.65"
            y1="16.65"
            x2="21"
            y2="21"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
    </svg>
);

const NarrativeHero = () => {
    const { setSearchParams, theme } = useStore();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const [searchFocused, setSearchFocused] = useState(false);
    const [activeField, setActiveField] = useState(null);
    const [destination, setDestination] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState('2');
    const [activeDestination, setActiveDestination] = useState(0);

    // Search Suggestions State
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleDestinationChange = (e) => {
        const val = e.target.value;
        setDestination(val);

        if (val.length > 0) {
            const uniqueLocations = [...new Set(allHotels.map(h => h.location))];
            const hotelNames = allHotels.map(h => h.name);

            const matches = [
                ...uniqueLocations.filter(l => l.toLowerCase().includes(val.toLowerCase())).map(l => ({
                    type: 'location',
                    text: l
                })),
                ...hotelNames.filter(n => n.toLowerCase().includes(val.toLowerCase())).map(n => ({
                    type: 'hotel',
                    text: n
                }))
            ].slice(0, 5);

            setSuggestions(matches);
            setShowSuggestions(matches.length > 0);
        } else {
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (text) => {
        setDestination(text);
        setShowSuggestions(false);
        setSearchFocused(false);
    };

    // Smooth spring-based scroll transforms
    const scrollProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    const heroOpacity = useTransform(scrollProgress, [0, 0.4], [1, 0]);
    const heroY = useTransform(scrollProgress, [0, 0.4], [0, -100]);
    const heroScale = useTransform(scrollProgress, [0, 0.4], [1, 0.95]);

    // Featured destinations carousel
    const destinations = [
        // Additional hotel destination images
        {
            name: 'Bali',
            country: 'Indonesia',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $350 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(34,197,94,0.25) 100%)'
        },
        {
            name: 'Dubai',
            country: 'UAE',
            image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $550 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(239,68,68,0.25) 100%)'
        },
        {
            name: 'Paris',
            country: 'France',
            image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $400 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(59,130,246,0.25) 100%)'
        },
        {
            name: 'Tokyo',
            country: 'Japan',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $500 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(244,63,94,0.25) 100%)'
        },
        {
            name: 'New York',
            country: 'USA',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $600 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(168,85,247,0.25) 100%)'
        },
        {
            name: 'Sydney',
            country: 'Australia',
            image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1600&h=900&q=80',
            price: 'From $480 / night',
            gradient: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(245,158,11,0.25) 100%)'
        }
    ];


    // Auto-rotate destinations
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveDestination((prev) => (prev + 1) % destinations.length);
        }, 7000);
        return () => clearInterval(interval);
    }, []);

    const handleSearch = () => {
        setSearchParams({ destination, checkIn, checkOut, guests, term: destination });
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    // Trust indicators
    const trustStats = [
        { icon: Star, value: '4.9/5', label: 'Guest Rating' },
        { icon: Award, value: '2M+', label: 'Happy Guests' },
        { icon: Globe, value: '150+', label: 'Destinations' }
    ];

    return (
        <div ref={containerRef} className="bg-bg-primary text-text-primary relative">
            {/* HERO SECTION */}
            <section
                className="min-h-screen w-full relative flex flex-col justify-center items-center overflow-hidden p-8">
                {/* Dynamic Background */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeDestination}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-0"
                    >
                        <motion.div
                            initial={{ scale: 1.1 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 10, ease: "easeOut" }}
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${destinations[activeDestination].image})` }}
                        />
                        {/* Multi-layer Overlay */}
                        <div
                            className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 via-40% to-black/60 [background-image:linear-gradient(to_bottom,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.1)_40%,rgba(0,0,0,0.6)_100%),radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
                    </motion.div>
                </AnimatePresence>

                {/* Main Content */}
                <motion.div
                    style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
                    className="z-10 w-full max-w-[1300px] flex flex-col items-center text-center"
                >
                    {/* Premium Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="mb-10"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="mt-10 inline-flex items-center gap-2.5 px-6 py-2.5 bg-white/15 backdrop-blur-[20px] backdrop-saturate-[180%] border border-white/30 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.2)] cursor-default"
                        >
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            >
                                <motion.div
                                    className="w-2 h-2 rounded-full bg-amber-400"
                                    animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                                />


                            </motion.div>
                            <span className="text-sm font-semibold text-white font-orbitron tracking-wide">
                                Luxury Travel Reimagined
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Headline */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        className="mb-8"
                    >


                        <motion.h1
                            initial={{ opacity: 0, y: 32 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="
    m-0
    text-[clamp(3.25rem,7.5vw,7rem)]
    font-extrabold
    font-sans
    leading-[1.05]
    tracking-[-0.04em]
    text-gray-200/60
    max-w-[1100px]
  "
                        >
                            Find Your Perfect
                        </motion.h1>

                        <motion.h1
                            initial={{ opacity: 0, y: 32 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="
    mt-2
    text-[clamp(3.5rem,8vw,7.5rem)]
    font-semibold
    font-orbitron
    leading-[1.02]
    tracking-[-0.03em]
    text-transparent
    bg-clip-text
   bg-gradient-to-br
from-black
via-zinc-800
to-zinc-600

  "
                        >
                            Escape
                        </motion.h1>

                    </motion.div>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-[clamp(1.125rem,2.2vw,1.375rem)] text-white/70 max-w-[680px] leading-relaxed mb-14 font-sans font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                    >
                        Discover hand-picked luxury hotels and extraordinary stays in the world's most breathtaking
                        destinations.
                    </motion.p>

                    {/* Luxury Glass Search Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            duration: 0.6,
                            delay: 0.8,
                            ease: [0.4, 0, 0.2, 1]
                        }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full max-w-[1100px] mb-16 relative z-30"
                    >
                        <div
                            className={`bg-white/95 backdrop-blur-2xl backdrop-saturate-150
                            border border-white/40 rounded-full p-3 flex items-center
                            shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.4)]
                            transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                            ${searchFocused ? 'shadow-[0_35px_60px_-12px_rgba(0,0,0,0.35)]' : ''}`}
                        >

                            {/* Destination */}
                            <div
                                className={`flex-[1.5] relative p-4 px-6 rounded-xl transition-all duration-300
                                    ${activeField === 'destination'
                                        ? 'bg-white/30 backdrop-blur-sm'
                                        : 'bg-transparent'}`}
                                onMouseEnter={() => setActiveField('destination')}
                                onMouseLeave={() => !searchFocused && setActiveField(null)}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-white/30 to-white/10 border border-white/20">
                                        <MapPin size={20} className="text-gray-700" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <label
                                            className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide">
                                            DESTINATION
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Where do you want to go?"
                                            value={destination}
                                            onChange={handleDestinationChange}
                                            onFocus={() => {
                                                setSearchFocused(true);
                                                setActiveField('destination');
                                                if (destination.length > 0) setShowSuggestions(true);
                                            }}
                                            onBlur={() =>
                                                setTimeout(() => {
                                                    setSearchFocused(false);
                                                    setShowSuggestions(false);
                                                }, 200)
                                            }
                                            className="w-full bg-transparent border-none text-gray-900 text-lg font-semibold outline-none p-0 placeholder-gray-400"
                                        />
                                    </div>
                                </div>

                                {/* Suggestions */}
                                <AnimatePresence>
                                    {showSuggestions && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                                            className="absolute top-[calc(100%+0.75rem)] left-0 w-full min-w-[320px]
                                                bg-white/95 backdrop-blur-xl border border-white/30
                                                rounded-xl p-3 shadow-2xl z-[100]"
                                        >
                                            <div className="mb-2 px-2">
                                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">SUGGESTIONS</h4>
                                            </div>
                                            {suggestions.map((item, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    whileHover={{
                                                        backgroundColor: 'rgba(255,255,255,0.8)',
                                                        scale: 1.02
                                                    }}
                                                    onClick={() => handleSuggestionClick(item.text)}
                                                    className="p-3 rounded-lg cursor-pointer flex items-center gap-4
                                                        text-gray-800 transition-all duration-200 hover:shadow-sm"
                                                >
                                                    <div
                                                        className={`w-10 h-10 rounded-lg flex items-center justify-center
                                                            ${item.type === 'location' ? 'bg-blue-50' : 'bg-purple-50'}`}
                                                    >
                                                        {item.type === 'location' ? (
                                                            <MapPin size={16} className="text-blue-600" />
                                                        ) : (
                                                            <Building2 size={16} className="text-purple-600" />
                                                        )}
                                                    </div>
                                                    <span className="text-sm font-medium flex-1">{item.text}</span>
                                                    <ChevronRight size={16} className="text-gray-400" />
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Divider */}
                            <div
                                className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-2" />

                            {/* Check In */}
                            <DatePicker
                                mode="single"
                                selected={checkIn ? new Date(checkIn) : null}
                                onChange={(date) => setCheckIn(date)}
                                theme="light"
                                popupPosition="top"
                                className="flex-1"
                            >
                                <div
                                    className={`p-4 px-6 rounded-xl transition-all duration-300
                                        ${activeField === 'checkin'
                                            ? 'bg-white/30 backdrop-blur-sm'
                                            : 'bg-transparent'}`}
                                    onMouseEnter={() => setActiveField('checkin')}
                                    onMouseLeave={() => setActiveField(null)}
                                >
                                    <div className="flex items-center gap-4 pointer-events-none">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-white/30 to-white/10 border border-white/20">
                                            <Calendar size={20} className="text-gray-700" />
                                        </div>
                                        <div>
                                            <label
                                                className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide">
                                                CHECK IN
                                            </label>
                                            <div className={`text-base font-semibold ${!checkIn && 'text-gray-400'}`}>
                                                {checkIn
                                                    ? new Date(checkIn).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric'
                                                    })
                                                    : 'Select date'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </DatePicker>

                            {/* Divider */}
                            <div
                                className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-2" />

                            {/* Check Out */}
                            <DatePicker
                                mode="single"
                                selected={checkOut ? new Date(checkOut) : null}
                                onChange={(date) => setCheckOut(date)}
                                minDate={checkIn ? new Date(checkIn) : new Date()}
                                theme="light"
                                popupPosition="top"
                                className="flex-1"
                            >
                                <div
                                    className={`p-4 px-6 rounded-xl transition-all duration-300
                                        ${activeField === 'checkout'
                                            ? 'bg-white/30 backdrop-blur-sm'
                                            : 'bg-transparent'}`}
                                    onMouseEnter={() => setActiveField('checkout')}
                                    onMouseLeave={() => setActiveField(null)}
                                >
                                    <div className="flex items-center gap-4 pointer-events-none">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-white/30 to-white/10 border border-white/20">
                                            <Calendar size={20} className="text-gray-700" />
                                        </div>
                                        <div>
                                            <label
                                                className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide">
                                                CHECK OUT
                                            </label>
                                            <div className={`text-base font-semibold ${!checkOut && 'text-gray-400'}`}>
                                                {checkOut
                                                    ? new Date(checkOut).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric'
                                                    })
                                                    : 'Select date'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </DatePicker>

                            {/* Divider */}
                            <div
                                className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-2" />

                            {/* Guests */}
                            <div
                                className={`flex-[0.9] p-4 px-6 rounded-xl transition-all duration-300
                                    ${activeField === 'guests'
                                        ? 'bg-white/30 backdrop-blur-sm'
                                        : 'bg-transparent'}`}
                                onMouseEnter={() => setActiveField('guests')}
                                onMouseLeave={() => setActiveField(null)}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-white/30 to-white/10 border border-white/20">
                                        <Users size={20} className="text-gray-700" />
                                    </div>
                                    <div>
                                        <label
                                            className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide">
                                            GUESTS
                                        </label>
                                        <select
                                            value={guests}
                                            onChange={(e) => setGuests(e.target.value)}
                                            className="bg-transparent border-none text-gray-900 text-base font-semibold outline-none cursor-pointer appearance-none w-full"
                                        >
                                            <option value="1">1 Guest</option>
                                            <option value="2">2 Guests</option>
                                            <option value="3">3 Guests</option>
                                            <option value="4">4 Guests</option>
                                            <option value="5">5+ Guests</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Search Button - Grok Style */}
                            <motion.button
                                onClick={handleSearch}
                                whileHover={{
                                    scale: 1.02,
                                    backgroundColor: '#000000'
                                }}
                                whileTap={{ scale: 0.96 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className="
    ml-4
    w-16 h-16
    rounded-full
    bg-black
    text-white
    flex items-center justify-center
    shadow-[0_4px_12px_rgba(0,0,0,0.3)]
    border border-white/20
    relative overflow-hidden
    group
  "
                            >

                                <div
                                    className="
      absolute inset-0
      bg-gradient-to-tr from-white/10 to-transparent
      opacity-0
      group-hover:opacity-100
      transition-opacity duration-300
    "
                                />

                                <GrokSearchIcon
                                    className="relative z-10 text-white w-8 h-8"
                                />
                            </motion.button>

                        </div>

                        {/* Quick Search Tags */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2 }}
                            className="mt-6 flex gap-3 justify-center flex-wrap"
                        >
                            {['Santorini', 'Maldives', 'Paris', 'Tokyo', 'Bali'].map((tag, idx) => (
                                <motion.button
                                    key={tag}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.3 + idx * 0.1 }}
                                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.9)' }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        setDestination(tag);
                                        handleSearch();
                                    }}
                                    className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-sm font-medium text-gray-700
                                        border border-white/40 hover:border-white/60 transition-all duration-200"
                                >
                                    {tag}
                                </motion.button>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex gap-12 items-center justify-center flex-wrap"
                    >
                        {trustStats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.3 + idx * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <div
                                    className="w-[42px] h-[42px] rounded-xl bg-white/10 backdrop-blur-[10px] flex items-center justify-center border border-white/20">
                                    <stat.icon size={18} className="text-white/95" />
                                </div>
                                <div className="text-left">
                                    <div className="text-[1.1rem] font-bold text-white font-sans leading-none">
                                        {stat.value}
                                    </div>
                                    <div className="text-[0.8rem] text-white/80 font-sans mt-1">
                                        {stat.label}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
};

export default NarrativeHero;