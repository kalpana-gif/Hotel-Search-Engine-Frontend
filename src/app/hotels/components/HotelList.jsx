import React from 'react';
import useStore from '../../../store/useStore';
import HotelCard from './HotelCard';
import { motion } from 'framer-motion';
import { Ban } from 'lucide-react';
const HotelList = () => {
    const { filteredHotels: hotels } = useStore();

    return (
        <section className="hotels-section" style={{ padding: '4rem 0' }}>
            <div className="container">
                <div className="section-header" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'end',
                    marginBottom: '2rem'
                }}>
                    <div>
                        <h2 className="section-title" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Available Hotels</h2>
                        <p className="results-count" style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Showing {hotels.length} properties</p>
                    </div>
                </div>

                {hotels.length === 0 ? (
                    <div className="no-results" style={{ textAlign: 'center', padding: '6rem 2rem', color: 'var(--text-secondary)' }}>
                        <h3>No hotels found</h3>
                        <p>Try adjusting your search criteria to find what you're looking for.</p>
                    </div>
                ) : (
                    <div className="hotels-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                        gap: '2rem'
                    }}>
                        {hotels.map((hotel, index) => (
                            <motion.div
                                key={hotel.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <HotelCard hotel={hotel} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default HotelList;
