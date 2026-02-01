import React from 'react';
import useStore from '../../store/useStore';
import { X, Trash2, ShoppingBag, ChevronRight, MapPin, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, cart, removeFromCart, clearCart } = useStore();

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + item.price, 0);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    const drawerVariants = {
        hidden: { x: '100%' },
        visible: {
            x: 0,
            transition: { type: 'spring', damping: 30, stiffness: 300 }
        },
        exit: {
            x: '100%',
            transition: { type: 'spring', damping: 30, stiffness: 300 }
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        onClick={() => toggleCart(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[1000]"
                    />

                    {/* Drawer */}
                    <motion.div
                        variants={drawerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                        className="fixed inset-y-0 right-0 z-[1001] w-full max-w-md bg-[var(--bg-card)] shadow-2xl flex flex-col h-full border-l border-[var(--border)]"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-[var(--border)] bg-[var(--bg-card)]/80 backdrop-blur-md sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-[var(--accent)]/10 rounded-xl text-[var(--accent)]">
                                    <ShoppingBag size={20} strokeWidth={2} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-[var(--text-primary)]">Your Trip</h2>
                                    <p className="text-sm text-[var(--text-secondary)] font-medium">
                                        {cart.length} {cart.length === 1 ? 'Item' : 'Items'} selected
                                    </p>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => toggleCart(false)}
                                className="p-2 rounded-full hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                            >
                                <X size={24} strokeWidth={1.5} />
                            </motion.button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[var(--bg-primary)]">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                                    <div className="w-20 h-20 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center mb-6">
                                        <ShoppingBag size={32} className="text-[var(--text-muted)]" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">Your cart is empty</h3>
                                    <p className="text-[var(--text-secondary)] max-w-[260px] leading-relaxed mb-8">
                                        Looks like you haven't added any stays to your trip yet.
                                    </p>
                                    <button
                                        onClick={() => toggleCart(false)}
                                        className="px-6 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold hover:opacity-90 transition-opacity"
                                    >
                                        Start Exploring
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <AnimatePresence mode="popLayout">
                                        {cart.map((item) => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                className="group relative bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-3 flex gap-4 transition-all hover:border-[var(--accent)] hover:shadow-lg"
                                            >
                                                {/* Image */}
                                                <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                    {item.rating && (
                                                        <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur text-white text-[10px] font-bold flex items-center gap-1">
                                                            <Star size={10} fill="currentColor" /> {item.rating}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 flex flex-col min-w-0 py-1">
                                                    <div className="flex justify-between items-start gap-2">
                                                        <h4 className="font-bold text-[var(--text-primary)] truncate text-lg">
                                                            {item.name}
                                                        </h4>
                                                        <motion.button
                                                            whileHover={{ scale: 1.1, color: '#ef4444' }}
                                                            whileTap={{ scale: 0.9 }}
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-[var(--text-muted)] hover:text-red-500 p-1 -mr-1 transition-colors"
                                                        >
                                                            <Trash2 size={18} strokeWidth={1.5} />
                                                        </motion.button>
                                                    </div>

                                                    <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)] mt-1 mb-auto">
                                                        <MapPin size={12} strokeWidth={1.5} />
                                                        <span className="truncate">{item.location}</span>
                                                    </div>

                                                    <div className="flex items-end justify-between mt-2">
                                                        <div>
                                                            <span className="block text-xs text-[var(--text-muted)]">Price per night</span>
                                                            <div className="flex items-baseline gap-1">
                                                                <span className="text-xl font-bold text-[var(--accent)]">${item.price}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-1">
                                                            {item.amenities?.slice(0, 2).map((amenity, i) => (
                                                                <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border)] font-medium">
                                                                    {amenity}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    {cart.length > 0 && (
                                        <button
                                            onClick={clearCart}
                                            className="w-full py-3 text-sm text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-500/5 rounded-xl border border-dashed border-[var(--border)] hover:border-red-200 transition-all flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={14} /> Clear Cart
                                        </button>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-[var(--bg-card)] border-t border-[var(--border)] space-y-6">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-[var(--text-secondary)]">
                                        <span className="text-sm font-medium">Subtotal ({cart.length} items)</span>
                                        <span className="font-semibold text-[var(--text-primary)]">${getTotalPrice()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[var(--text-secondary)]">
                                        <span className="text-sm font-medium">Taxes & Fees</span>
                                        <span className="font-semibold text-[var(--text-primary)]">Calculated at next step</span>
                                    </div>
                                    <div className="pt-4 border-t border-[var(--border)] flex justify-between items-end">
                                        <div>
                                            <span className="block text-sm text-[var(--text-secondary)] mb-0.5">Total Amount</span>
                                            <span className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                                                ${getTotalPrice()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => {
                                        alert(`Checkout completed! Total: $${getTotalPrice()}`);
                                        clearCart();
                                        toggleCart(false);
                                    }}
                                    className="w-full py-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] font-bold text-lg shadow-xl hover:shadow-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
                                >
                                    <span className="relative z-10">Proceed to Checkout</span>
                                    <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;