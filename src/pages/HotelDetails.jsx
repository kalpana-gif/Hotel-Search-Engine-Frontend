import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { allHotels } from '../lib/hotels';
import { Star, MapPin, Users, Check, Share2, Heart, Info, Clock, Shield, Award, Sparkles, Navigation } from 'lucide-react';
import useStore from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const HotelDetails = () => {
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const { addToCart, cart } = useStore();
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [activeImage, setActiveImage] = useState(0);
    const [activeTab, setActiveTab] = useState('overview');
    const theme = useStore((state) => state.theme);

    useEffect(() => {
        const foundHotel = allHotels.find(h => h.id === parseInt(id));
        setHotel(foundHotel);
        if (foundHotel && foundHotel.rooms.length > 0) {
            setSelectedRoom(foundHotel.rooms[0]);
        }
    }, [id]);

    if (!hotel) return <div className="min-h-screen flex items-center justify-center pt-24">Loading...</div>;

    const images = hotel.images || [hotel.image];
    const isInCart = cart.some(item => item.id === hotel.id);

    const handleAddToCart = () => {
        const itemToAdd = {
            ...hotel,
            price: selectedRoom ? selectedRoom.price : hotel.price,
            selectedRoom: selectedRoom ? selectedRoom.name : 'Standard'
        };
        addToCart(itemToAdd);
    };

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'rooms', label: 'Rooms & Packages' },
        { id: 'reviews', label: 'Guest Reviews' },
        { id: 'location', label: 'Location' },
        { id: 'policies', label: 'Policies' }
    ];

    return (
        <div className="min-h-screen bg-bg-primary pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider border border-accent/20">
                                Premium Resort
                            </span>
                            <div className="flex items-center gap-1 text-yellow-500 font-semibold">
                                <Star size={16} fill="currentColor" />
                                <span>{hotel.rating}</span>
                                <span className="text-text-secondary font-normal">({hotel.reviews} reviews)</span>
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-text-primary leading-tight mb-2">
                            {hotel.name}
                        </h1>
                        <div className="flex items-center gap-2 text-text-secondary text-lg">
                            <MapPin size={20} className="text-accent" />
                            <span>{hotel.location}</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-bg-secondary transition-colors text-text-primary">
                            <Share2 size={20} />
                        </button>
                        <button className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-bg-secondary transition-colors text-text-primary">
                            <Heart size={20} />
                        </button>
                        <div className="bg-bg-secondary p-3 px-6 rounded-2xl text-right min-w-[160px]">
                            <div className="text-xs text-text-secondary font-medium uppercase tracking-wide">Starting from</div>
                            <div className="text-2xl font-black text-accent">${hotel.price} <span className="text-sm font-normal text-text-secondary">/ night</span></div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Gallery & Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-gray-200 shadow-lg relative group">
                                <img
                                    src={images[activeImage]}
                                    alt={hotel.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`relative w-28 h-20 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300
                                            ${idx === activeImage ? 'ring-2 ring-accent scale-105 shadow-md' : 'opacity-70 hover:opacity-100 hover:scale-105'}
                                        `}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tabs Navigation */}
                        <div className="sticky top-24 z-30 bg-bg-primary/95 backdrop-blur-md py-2 border-b border-border">
                            <div className="flex gap-6 overflow-x-auto pb-px hide-scrollbar">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`pb-3 text-sm font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap
                                            ${activeTab === tab.id
                                                ? 'border-accent text-accent'
                                                : 'border-transparent text-text-secondary hover:text-text-primary'}
                                        `}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tab Content */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="min-h-[300px]"
                            >
                                {activeTab === 'overview' && (
                                    <div className="space-y-6">
                                        <div className="prose prose-lg text-text-secondary leading-relaxed max-w-none">
                                            <p>{hotel.description}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-text-primary mb-4">Top Amenities</h3>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                {hotel.amenities.map(amenity => (
                                                    <div key={amenity} className="flex items-center gap-3 p-3 rounded-xl bg-bg-secondary/50 border border-border/50">
                                                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                                                            <Check size={16} strokeWidth={3} />
                                                        </div>
                                                        <span className="font-medium text-text-primary">{amenity}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'rooms' && (
                                    <div className="space-y-8">
                                        {/* Exclusive Packages */}
                                        {hotel.packages && hotel.packages.length > 0 && (
                                            <div>
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Sparkles className="text-yellow-500" size={20} />
                                                    <h3 className="text-xl font-bold text-text-primary">Exclusive Packages</h3>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {hotel.packages.map((pkg, idx) => (
                                                        <div key={idx} className="p-5 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 relative overflow-hidden group hover:shadow-lg transition-all">
                                                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                                                                Save ${pkg.savings}
                                                            </div>
                                                            <h4 className="font-bold text-lg text-text-primary mb-1">{pkg.name}</h4>
                                                            <p className="text-text-secondary text-sm mb-3">{pkg.description}</p>
                                                            <div className="flex items-baseline gap-2">
                                                                <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">${pkg.price}</span>
                                                                <span className="text-xs text-text-secondary line-through">${pkg.price + pkg.savings}</span>
                                                            </div>
                                                            <button className="mt-3 w-full py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-md">
                                                                Select Offer
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Rooms List */}
                                        <div>
                                            <h3 className="text-xl font-bold text-text-primary mb-4">Available Rooms</h3>
                                            <div className="space-y-4">
                                                {hotel.rooms && hotel.rooms.map(room => (
                                                    <div
                                                        key={room.name}
                                                        onClick={() => setSelectedRoom(room)}
                                                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col md:flex-row gap-4 items-start md:items-center relative overflow-hidden
                                                            ${selectedRoom?.name === room.name
                                                                ? 'border-accent bg-accent/5'
                                                                : 'border-border bg-transparent hover:border-gray-300 hover:shadow-sm'}
                                                        `}
                                                    >
                                                        {selectedRoom?.name === room.name && (
                                                            <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
                                                                Selected
                                                            </div>
                                                        )}
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start mb-1">
                                                                <h4 className="font-bold text-lg text-text-primary">{room.name}</h4>
                                                            </div>
                                                            <p className="text-text-secondary text-sm mb-3">{room.description}</p>
                                                            <div className="flex items-center gap-4 text-xs font-medium text-text-secondary uppercase tracking-wide">
                                                                <div className="flex items-center gap-1"><Users size={14} /> {room.capacity} Guests</div>
                                                                <div className="flex items-center gap-1"><Award size={14} /> {room.size || '35m²'}</div>
                                                            </div>
                                                        </div>
                                                        <div className="text-right min-w-[100px] flex flex-row md:flex-col items-center md:items-end gap-2 md:gap-0 justify-between w-full md:w-auto mt-2 md:mt-0 border-t md:border-t-0 border-border pt-3 md:pt-0">
                                                            <div>
                                                                <div className="text-2xl font-black text-accent">${room.price}</div>
                                                                <div className="text-xs text-text-secondary">/ night</div>
                                                            </div>
                                                            {selectedRoom?.name !== room.name && (
                                                                <div className="hidden md:block text-accent text-sm font-bold">Select</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="space-y-6">
                                        {/* Summary Card */}
                                        <div className="bg-bg-secondary p-6 rounded-2xl flex flex-col md:flex-row items-center gap-8">
                                            <div className="text-center">
                                                <div className="text-5xl font-black text-accent">{hotel.rating}</div>
                                                <div className="flex justify-center gap-1 my-2">
                                                    {[1, 2, 3, 4, 5].map(star => (
                                                        <Star key={star} size={16} fill={star <= Math.round(hotel.rating) ? "#fbbf24" : "none"} stroke={star <= Math.round(hotel.rating) ? "#fbbf24" : "currentColor"} className={star <= Math.round(hotel.rating) ? "" : "text-gray-400"} />
                                                    ))}
                                                </div>
                                                <div className="text-sm text-text-secondary font-medium">Based on {hotel.reviews} reviews</div>
                                            </div>
                                            <div className="flex-1 w-full space-y-2">
                                                {['Cleanliness', 'Location', 'Service', 'Comfort'].map((cat, i) => (
                                                    <div key={cat} className="flex items-center gap-4 text-sm">
                                                        <span className="w-24 font-medium text-text-secondary">{cat}</span>
                                                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                            <div className="h-full bg-accent rounded-full" style={{ width: `${90 + (i % 3) * 3}%` }}></div>
                                                        </div>
                                                        <span className="font-bold text-text-primary">{(4.5 + (i * 0.1)).toFixed(1)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Reviews List */}
                                        <div className="space-y-4">
                                            {hotel.reviewsList && hotel.reviewsList.length > 0 ? (
                                                hotel.reviewsList.map((review, idx) => (
                                                    <div key={idx} className="p-6 rounded-2xl border border-border hover:bg-bg-secondary/30 transition-colors">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                                                    {review.user ? review.user.charAt(0) : 'G'}
                                                                </div>
                                                                <div>
                                                                    <div className="font-bold text-text-primary">{review.user}</div>
                                                                    <div className="text-xs text-text-secondary">{review.date || 'Recent'}</div>
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-0.5">
                                                                {[1, 2, 3, 4, 5].map(star => (
                                                                    <Star key={star} size={14} fill={star <= review.rating ? "#fbbf24" : "none"} stroke={star <= review.rating ? "#fbbf24" : "currentColor"} className={star <= review.rating ? "" : "text-gray-300"} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <p className="text-text-secondary leading-relaxed">"{review.comment}"</p>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-center py-12 text-text-secondary">No reviews available yet.</div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'location' && (
                                    <div className="space-y-6">
                                        <div className="aspect-[21/9] bg-gray-200 dark:bg-gray-800 rounded-3xl flex items-center justify-center text-text-secondary font-medium">
                                            Map Placeholder (Integration Required)
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-text-primary mb-4">Nearby Attractions</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {hotel.nearbyAttractions && hotel.nearbyAttractions.length > 0 ? (
                                                    hotel.nearbyAttractions.map((place, idx) => (
                                                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-border bg-bg-secondary/20">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                                                    <Navigation size={18} />
                                                                </div>
                                                                <div>
                                                                    <div className="font-bold text-text-primary">{place.name}</div>
                                                                    <div className="text-xs text-text-secondary uppercase tracking-wide">{place.type}</div>
                                                                </div>
                                                            </div>
                                                            <div className="font-semibold text-text-secondary text-sm">{place.distance}</div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="text-text-secondary">Explore the city center, just minutes away.</div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'policies' && (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="p-6 rounded-2xl bg-bg-secondary border border-border">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Clock className="text-accent" size={24} />
                                                    <h3 className="text-lg font-bold text-text-primary">Check-in & Out</h3>
                                                </div>
                                                <div className="space-y-3">
                                                    <div className="flex justify-between py-2 border-b border-border/50">
                                                        <span className="text-text-secondary">Check-in</span>
                                                        <span className="font-bold text-text-primary">{hotel.policies?.checkIn || '3:00 PM'}</span>
                                                    </div>
                                                    <div className="flex justify-between py-2 border-b border-border/50">
                                                        <span className="text-text-secondary">Check-out</span>
                                                        <span className="font-bold text-text-primary">{hotel.policies?.checkOut || '11:00 AM'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-6 rounded-2xl bg-bg-secondary border border-border">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Shield className="text-accent" size={24} />
                                                    <h3 className="text-lg font-bold text-text-primary">Cancellation & Rules</h3>
                                                </div>
                                                <div className="space-y-3 text-sm text-text-secondary leading-relaxed">
                                                    <p><strong className="text-text-primary">Cancellation:</strong> {hotel.policies?.cancellation || 'Free cancellation up to 24 hours before check-in.'}</p>
                                                    <p><strong className="text-text-primary">Pets:</strong> {hotel.policies?.pets || 'Pets are allowed mostly.'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right Column: Sticky Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 p-6 rounded-3xl bg-bg-secondary/50 border border-border backdrop-blur-md shadow-xl">
                            <h3 className="text-xl font-bold text-text-primary mb-6">Book your stay</h3>

                            {/* Selected Room Preview */}
                            <div className="mb-6 p-4 rounded-xl bg-bg-primary border border-border">
                                <div className="text-sm text-text-secondary mb-1">Selected Room</div>
                                <div className="font-bold text-text-primary flex justify-between items-center">
                                    <span>{selectedRoom ? selectedRoom.name : 'Standard Room'}</span>
                                    <Check size={16} className="text-success" />
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-text-secondary">Price per night</span>
                                    <span className="font-bold text-text-primary">${selectedRoom ? selectedRoom.price : hotel.price}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-text-secondary">Taxes & Fees (10%)</span>
                                    <span className="font-bold text-text-primary">${Math.round((selectedRoom ? selectedRoom.price : hotel.price) * 0.1)}</span>
                                </div>
                                <div className="h-px bg-border my-2"></div>
                                <div className="flex justify-between items-center text-lg">
                                    <span className="font-bold text-text-primary">Total / Night</span>
                                    <span className="font-black text-accent">${Math.round((selectedRoom ? selectedRoom.price : hotel.price) * 1.1)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={isInCart}
                                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-2
                                    ${isInCart ? 'bg-success text-white cursor-default' : 'bg-accent text-white hover:brightness-110 shadow-accent/30'}
                                `}
                            >
                                {isInCart ? <Check size={20} /> : null}
                                {isInCart ? 'Added to Trip' : 'Reserve Now'}
                            </button>

                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-secondary">
                                <Shield size={12} />
                                <span>Secure Booking • Best Price Guarantee</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetails;
