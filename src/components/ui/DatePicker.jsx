import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isWithinInterval, startOfDay } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DatePicker = ({
    selected,
    onChange,
    mode = 'range', // 'range' | 'single'
    className = '',
    placeholder = 'Select dates',
    minDate = new Date(),
    theme = 'light', // 'light' | 'dark'
    popupPosition = 'bottom', // 'bottom' | 'top'
    children
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [hoveredDate, setHoveredDate] = useState(null);
    const containerRef = useRef(null);

    // Initial sync
    useEffect(() => {
        if (selected?.start) {
            setCurrentMonth(selected.start);
        } else if (selected instanceof Date) {
            setCurrentMonth(selected);
        }
    }, [selected]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const handleDateClick = (date) => {
        if (date < startOfDay(minDate)) return;

        if (mode === 'single') {
            onChange(date);
            setIsOpen(false);
            return;
        }

        // Range mode logic
        if (!selected?.start || (selected?.start && selected?.end)) {
            // New selection
            onChange({ start: date, end: null });
        } else {
            // Complete range
            if (date < selected.start) {
                onChange({ start: date, end: selected.start });
            } else {
                onChange({ ...selected, end: date });
            }
            setIsOpen(false);
        }
    };

    // Calendar Generation
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Fill empty slots for start of week (Sunday start)
    const startDay = monthStart.getDay();
    const blanks = Array(startDay).fill(null);

    const isDateSelected = (date) => {
        if (mode === 'single') {
            return selected && isSameDay(date, selected);
        }
        return (selected?.start && isSameDay(date, selected.start)) ||
            (selected?.end && isSameDay(date, selected.end));
    };

    const isDateInRange = (date) => {
        if (mode === 'single') return false;

        let targetEnd = selected?.end;
        if (!selected?.end && hoveredDate && selected?.start) {
            targetEnd = hoveredDate;
        }

        if (selected?.start && targetEnd) {
            const start = selected.start < targetEnd ? selected.start : targetEnd;
            const end = selected.start < targetEnd ? targetEnd : selected.start;
            return isWithinInterval(date, { start, end });
        }
        return false;
    };

    const formatDateDisplay = () => {
        if (mode === 'single') {
            return selected ? format(selected, 'MMM dd, yyyy') : '';
        }
        if (!selected?.start) return '';
        if (!selected?.end) return format(selected.start, 'MMM dd');
        return `${format(selected.start, 'MMM dd')} - ${format(selected.end, 'MMM dd')}`;
    };

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            {/* Input Trigger */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="w-full h-full cursor-pointer"
            >
                {children ? (
                    children
                ) : (
                    <input
                        readOnly
                        value={formatDateDisplay()}
                        placeholder={placeholder}
                        className={`w-full h-full bg-transparent border-none outline-none cursor-pointer font-medium 
                            ${theme === 'dark' ? 'text-white placeholder:text-white/50' : 'text-gray-900 placeholder:text-gray-400'}`}
                    />
                )}
            </div>

            {/* Dropdown / Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
                        className={`absolute ${popupPosition === 'top' ? 'bottom-[calc(100%+12px)]' : 'top-[calc(100%+12px)]'} left-0 z-50 p-6 rounded-2xl shadow-2xl min-w-[320px]
                            ${theme === 'light'
                                ? 'bg-white border border-gray-200 text-gray-900'
                                : 'bg-gray-900 border border-gray-700 text-white'}`}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <motion.button
                                onClick={prevMonth}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className={`p-2 rounded-lg transition-colors ${theme === 'light'
                                    ? 'hover:bg-gray-100'
                                    : 'hover:bg-gray-800'
                                    }`}
                            >
                                <ChevronLeft size={20} />
                            </motion.button>
                            <span className="text-base font-semibold">
                                {format(currentMonth, 'MMMM yyyy')}
                            </span>
                            <motion.button
                                onClick={nextMonth}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className={`p-2 rounded-lg transition-colors ${theme === 'light'
                                    ? 'hover:bg-gray-100'
                                    : 'hover:bg-gray-800'
                                    }`}
                            >
                                <ChevronRight size={20} />
                            </motion.button>
                        </div>

                        {/* Days Header */}
                        <div className="grid grid-cols-7 mb-2">
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                <div key={day} className={`text-center text-xs font-semibold py-1 ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'
                                    }`}>
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {blanks.map((_, i) => (
                                <div key={`blank-${i}`} />
                            ))}
                            {daysInMonth.map(date => {
                                const isDisabled = date < startOfDay(minDate);
                                const isSelected = isDateSelected(date);
                                const inRange = isDateInRange(date);
                                const isCurrentDay = isToday(date);

                                return (
                                    <motion.button
                                        key={date.toString()}
                                        onClick={() => !isDisabled && handleDateClick(date)}
                                        onMouseEnter={() => !isDisabled && setHoveredDate(date)}
                                        onMouseLeave={() => setHoveredDate(null)}
                                        disabled={isDisabled}
                                        whileHover={!isDisabled ? { scale: 1.1 } : {}}
                                        whileTap={!isDisabled ? { scale: 0.95 } : {}}
                                        className={`
                                            relative h-10 w-10 text-sm rounded-lg flex items-center justify-center transition-all duration-200 font-medium
                                            ${isDisabled
                                                ? 'opacity-30 cursor-not-allowed'
                                                : theme === 'light'
                                                    ? 'cursor-pointer hover:bg-gray-100'
                                                    : 'cursor-pointer hover:bg-gray-800'
                                            }
                                            ${isSelected
                                                ? theme === 'light'
                                                    ? 'bg-gray-900 text-white hover:bg-gray-800 !opacity-100 shadow-lg scale-105'
                                                    : 'bg-white text-gray-900 hover:bg-gray-100 !opacity-100 shadow-lg scale-105'
                                                : ''
                                            }
                                            ${inRange && !isSelected
                                                ? theme === 'light'
                                                    ? 'bg-gray-100 text-gray-900'
                                                    : 'bg-gray-800 text-white'
                                                : ''
                                            }
                                            ${!isSelected && !inRange && isCurrentDay
                                                ? theme === 'light'
                                                    ? 'ring-2 ring-gray-400 ring-offset-1'
                                                    : 'ring-2 ring-gray-500 ring-offset-1 ring-offset-gray-900'
                                                : ''
                                            }
                                        `}
                                    >
                                        {format(date, 'd')}
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Footer (Clear/Close) */}
                        <div className={`mt-5 flex justify-between items-center border-t pt-4 ${theme === 'light' ? 'border-gray-200' : 'border-gray-700'
                            }`}>
                            <motion.button
                                onClick={() => {
                                    onChange(mode === 'range' ? { start: null, end: null } : null);
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`text-sm font-medium transition-colors ${theme === 'light'
                                    ? 'text-gray-600 hover:text-gray-900'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                Clear
                            </motion.button>
                            <motion.button
                                onClick={() => setIsOpen(false)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${theme === 'light'
                                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                                    : 'bg-white text-gray-900 hover:bg-gray-100'
                                    }`}
                            >
                                Done
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DatePicker;