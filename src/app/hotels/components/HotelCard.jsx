import React from 'react';
import useStore from '../../../store/useStore';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HotelCard = ({ hotel }) => {
    const { selectHotel } = useStore();

    return (
        <motion.div
            layout
            className="hotel-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
                y: -8,
                boxShadow: 'var(--shadow-lg)'
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '1.25rem',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                boxShadow: 'var(--shadow-sm)',
                cursor: 'pointer'
            }}
            onClick={() => selectHotel(hotel)}
        >
            <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={hotel.image}
                    alt={hotel.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    padding: '0.35rem 0.6rem',
                    borderRadius: '0.75rem',
                    fontWeight: '700',
                    fontSize: '0.875rem',
                    color: '#1a1a1a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    <Star size={14} fill="#fbbf24" stroke="#fbbf24" /> {hotel.rating}
                </div>
            </div>

            <div className="hotel-content" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 className="hotel-name" style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    marginBottom: '0.5rem',
                    lineHeight: 1.3,
                    color: 'var(--text-primary)'
                }}>{hotel.name}</h3>

                <div className="hotel-location" style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                }}>
                    <MapPin size={16} className="text-accent" style={{ color: 'var(--accent)' }} /> {hotel.location}
                </div>

                <div className="hotel-amenities" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1.5rem'
                }}>
                    {hotel.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="amenity" style={{
                            backgroundColor: 'var(--bg-secondary)',
                            padding: '0.35rem 0.85rem',
                            borderRadius: '2rem',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                            fontWeight: 500
                        }}>
                            {amenity}
                        </span>
                    ))}
                    {hotel.amenities.length > 3 && (
                        <span className="amenity" style={{
                            backgroundColor: 'var(--bg-secondary)',
                            padding: '0.35rem 0.6rem',
                            borderRadius: '2rem',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                            fontWeight: 500
                        }}>+{hotel.amenities.length - 3}</span>
                    )}
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '1.25rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="price-info">
                        <span className="price-label" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.1rem' }}>per night</span>
                        <span className="price-amount" style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--accent)' }}>${hotel.price}</span>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: 'var(--accent)', color: 'white' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            backgroundColor: 'transparent',
                            color: 'var(--accent)',
                            border: '1px solid var(--accent)',
                            padding: '0.75rem 1.25rem',
                            borderRadius: '0.75rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        View Details <ArrowRight size={18} />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default HotelCard;
