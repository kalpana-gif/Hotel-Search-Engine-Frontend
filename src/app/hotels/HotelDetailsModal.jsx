import React, { useState, useEffect } from 'react';
import useStore from '../../store/useStore';
import { X, Star, MapPin, Wifi, Coffee, Utensils, Award, Users, Check, ChevronRight, Heart, Share2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HotelDetailsModal = () => {
    const { selectedHotel, closeHotel, addToCart, cart } = useStore();
    // ... existing state ...
    const [activeImage, setActiveImage] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState(null);

    // Reset state when hotel changes
    useEffect(() => {
        if (selectedHotel) {
            setActiveImage(0);
            if (selectedHotel.rooms && selectedHotel.rooms.length > 0) {
                setSelectedRoom(selectedHotel.rooms[0]);
            } else {
                setSelectedRoom(null);
            }
        }
    }, [selectedHotel]);

    if (!selectedHotel) return null;

    const images = selectedHotel.images || [selectedHotel.image];
    const isInCart = cart.some(item => item.id === selectedHotel.id);

    const handleAddToCart = () => {
        // ... existing logic ...
        const itemToAdd = {
            ...selectedHotel,
            price: selectedRoom ? selectedRoom.price : selectedHotel.price,
            selectedRoom: selectedRoom ? selectedRoom.name : 'Standard'
        };
        addToCart(itemToAdd);
        closeHotel();
    };

    const handleOpenFullDetails = () => {
        window.open(`/hotel/${selectedHotel.id}`, '_blank');
    };

    return (
        <AnimatePresence>
            {selectedHotel && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 2000,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '0'
                }}>
                    <motion.div
                        // ... existing backdrop styles ...
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeHotel}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.8)', // Darker, more premium backdrop
                            backdropFilter: 'blur(4px)'
                        }}
                    />

                    <motion.div
                        // ... existing modal styles ...
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 40 }}
                        transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                        style={{
                            backgroundColor: 'var(--bg-primary)', // Solid background, NOT glassy
                            width: '100%',
                            maxWidth: '1200px',
                            height: '95vh',
                            maxHeight: '900px',
                            borderRadius: '1.5rem',
                            overflow: 'hidden',
                            position: 'relative',
                            zIndex: 2001,
                            boxShadow: '0 50px 100px -20px rgba(0, 0, 0, 0.5)',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Interactive Header Actions */}
                        <div style={{
                            position: 'absolute',
                            top: '1.5rem',
                            right: '1.5rem',
                            zIndex: 10,
                            display: 'flex',
                            gap: '0.75rem'
                        }}>
                            <button
                                onClick={handleOpenFullDetails}
                                title="Open Full Details"
                                style={{
                                    background: 'rgba(255,255,255,0.9)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    transition: 'transform 0.2s',
                                    color: '#1a1a1a'
                                }} className="hover-scale">
                                <ExternalLink size={18} />
                            </button>
                            <button style={{
                                background: 'rgba(255,255,255,0.9)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                transition: 'transform 0.2s'
                            }} className="hover-scale">
                                <Share2 size={18} color="#1a1a1a" />
                            </button>
                            <button style={{
                                background: 'rgba(255,255,255,0.9)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                transition: 'transform 0.2s'
                            }} className="hover-scale">
                                <Heart size={18} color="#1a1a1a" />
                            </button>
                            <button
                                onClick={closeHotel}
                                style={{
                                    background: 'var(--text-primary)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                    color: 'var(--bg-primary)'
                                }}
                                className="hover-scale"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="modal-body" style={{ display: 'flex', height: '100%', flexDirection: 'column' }}>
                            {/* Mobile/Tablet adjustment could be done here with media queries usually.
                                 For now we assume desktop-first layout with flex-row on larger screens.
                             */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '55% 45%', // Split layout
                                height: '100%',
                                overflow: 'hidden'
                            }}>
                                {/* Left: Immersive Visuals */}
                                <div style={{
                                    position: 'relative',
                                    height: '100%',
                                    backgroundColor: '#000'
                                }}>
                                    <motion.img
                                        key={activeImage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5 }}
                                        src={images[activeImage]}
                                        alt={selectedHotel.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '0',
                                        left: '0',
                                        right: '0',
                                        padding: '5rem 2.5rem 2.5rem',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                                    }}>
                                        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                            {images.map((img, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setActiveImage(idx)}
                                                    style={{
                                                        width: '80px',
                                                        height: '60px',
                                                        borderRadius: '0.5rem',
                                                        border: idx === activeImage ? '2px solid white' : '2px solid transparent',
                                                        padding: 0,
                                                        cursor: 'pointer',
                                                        overflow: 'hidden',
                                                        flexShrink: 0,
                                                        opacity: idx === activeImage ? 1 : 0.7,
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <img src={img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Content & Booking - Scrollable */}
                                <div style={{
                                    padding: '3rem',
                                    overflowY: 'auto',
                                    backgroundColor: 'var(--bg-primary)'
                                }}>
                                    {/* Title Header */}
                                    <div style={{ marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                background: 'var(--accent)',
                                                color: 'white',
                                                borderRadius: '100px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                letterSpacing: '0.05em',
                                                textTransform: 'uppercase'
                                            }}>
                                                Premium Resort
                                            </span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24', fontWeight: 600, fontSize: '0.9rem' }}>
                                                <Star size={16} fill="#fbbf24" /> {selectedHotel.rating} ({selectedHotel.reviews} reviews)
                                            </div>
                                        </div>

                                        <h2 style={{
                                            fontSize: '2.5rem',
                                            fontWeight: 800,
                                            marginBottom: '0.75rem',
                                            lineHeight: 1.1,
                                            color: 'var(--text-primary)'
                                        }}>
                                            {selectedHotel.name}
                                        </h2>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                            <MapPin size={18} className="text-accent" style={{ color: 'var(--accent)' }} />
                                            <span style={{ borderBottom: '1px dashed var(--border)', cursor: 'pointer' }}>{selectedHotel.location}</span>
                                        </div>
                                    </div>

                                    <div style={{ width: '100%', height: '1px', background: 'var(--border)', marginBottom: '2rem' }}></div>

                                    {/* Overview */}
                                    <div style={{ marginBottom: '2.5rem' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>Overview</h3>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                                            {selectedHotel.description}
                                        </p>
                                    </div>

                                    {/* Amenities Grid */}
                                    <div style={{ marginBottom: '2.5rem' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>Amenities</h3>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                                            {selectedHotel.amenities.map(amenity => (
                                                <div key={amenity} style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.75rem',
                                                    color: 'var(--text-secondary)'
                                                }}>
                                                    <div style={{
                                                        background: 'var(--bg-secondary)',
                                                        padding: '0.4rem',
                                                        borderRadius: '0.5rem',
                                                        color: 'var(--success)'
                                                    }}>
                                                        <Check size={14} />
                                                    </div>
                                                    <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{amenity}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Room Selection */}
                                    <div style={{ marginBottom: '2rem' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>Select Room</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {selectedHotel.rooms && selectedHotel.rooms.map(room => (
                                                <div
                                                    key={room.name}
                                                    onClick={() => setSelectedRoom(room)}
                                                    style={{
                                                        padding: '1.25rem',
                                                        borderRadius: '1rem',
                                                        border: selectedRoom?.name === room.name ? '2px solid var(--accent)' : '1px solid var(--border)',
                                                        backgroundColor: selectedRoom?.name === room.name ? 'var(--bg-secondary)' : 'transparent',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s ease',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center'
                                                    }}
                                                >
                                                    <div>
                                                        <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{room.name}</div>
                                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                            <Users size={14} /> {room.capacity} Guests • {room.size || '35m²'}
                                                        </div>
                                                    </div>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>${room.price}</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/ night</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom Sticky Action */}
                                    <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                                        <button
                                            onClick={handleAddToCart}
                                            disabled={isInCart}
                                            style={{
                                                width: '100%',
                                                background: isInCart ? 'var(--success)' : 'var(--accent)',
                                                color: 'white',
                                                border: 'none',
                                                padding: '1.25rem',
                                                borderRadius: '1rem',
                                                fontSize: '1.1rem',
                                                fontWeight: 700,
                                                cursor: isInCart ? 'default' : 'pointer',
                                                boxShadow: '0 8px 20px -4px rgba(37, 99, 235, 0.4)',
                                                transition: 'transform 0.2s',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center'
                                            }}
                                            onMouseEnter={(e) => !isInCart && (e.currentTarget.style.transform = 'translateY(-2px)')}
                                            onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
                                        >
                                            <span>
                                                {isInCart ? 'Added to Trip' : 'Book Now'}
                                            </span>
                                            {!isInCart && (
                                                <span style={{ opacity: 0.9, fontWeight: 500 }}>
                                                    ${selectedRoom?.price || selectedHotel.price} <span style={{ fontSize: '0.8rem' }}>/ night</span>
                                                </span>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default HotelDetailsModal;
