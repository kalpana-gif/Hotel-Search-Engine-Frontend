import React, { useState, useEffect } from 'react';
import DatePicker from '../ui/DatePicker';
import useStore from '../../store/useStore';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const StickySearch = () => {
    const setSearchParams = useStore(state => state.setSearchParams);
    const { scrollY } = useScroll();
    const [isVisible, setIsVisible] = useState(false);

    // Show sticky search after scrolling past Hero (approx 500px)
    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsVisible(latest > 400);
        });
    }, [scrollY]);

    const [localParams, setLocalParams] = useState({
        term: '',
        dates: { start: null, end: null },
        guests: 2
    });

    const handleSearch = () => {
        setSearchParams({
            term: localParams.term,
            checkIn: localParams.dates.start,
            checkOut: localParams.dates.end,
            guests: localParams.guests
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    style={{
                        position: 'fixed',
                        top: '80px', // Below header
                        left: 0,
                        right: 0,
                        zIndex: 90,
                        display: 'flex',
                        justifyContent: 'center',
                        padding: '1rem',
                        pointerEvents: 'none' // Let clicks pass through around the bar
                    }}
                >
                    <div style={{
                        pointerEvents: 'auto',
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        padding: '0.5rem 0.5rem 0.5rem 1.5rem',
                        borderRadius: '100px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                        border: '1px solid rgba(0,0,0,0.05)',
                        maxWidth: '800px',
                        width: '100%'
                    }}>
                        {/* Compact Inputs */}
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', borderRight: '1px solid #e5e7eb', paddingRight: '1rem' }}>
                            <MapPin size={16} className="text-secondary" />
                            <input
                                type="text"
                                placeholder="Where to?"
                                value={localParams.term}
                                onChange={(e) => setLocalParams({ ...localParams, term: e.target.value })}
                                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.95rem' }}
                            />
                        </div>

                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', borderRight: '1px solid #e5e7eb', paddingRight: '1rem', height: '100%' }}>
                            <Calendar size={16} className="text-secondary" />
                            <div style={{ flex: 1 }}>
                                <DatePicker
                                    className="w-full"
                                    placeholder="Add dates"
                                    selected={localParams.dates}
                                    onChange={(dates) => setLocalParams({ ...localParams, dates })}
                                />
                            </div>
                        </div>

                        <div style={{ width: '100px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={16} className="text-secondary" />
                            <span style={{ fontSize: '0.95rem', color: '#666' }}>2 Guests</span>
                        </div>

                        <button
                            onClick={handleSearch}
                            style={{
                                background: 'black',
                                color: 'white',
                                border: 'none',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer'
                            }}
                        >
                            <Search size={18} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickySearch;
