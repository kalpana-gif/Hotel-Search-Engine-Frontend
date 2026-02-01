
import { allHotels } from '../lib/hotels';

export const createHotelSlice = (set) => ({
    searchParams: {
        term: '',
        checkIn: '',
        checkOut: '',
        guests: 2
    },
    filteredHotels: allHotels,
    selectedHotel: null,

    selectHotel: (hotel) => set({ selectedHotel: hotel }),
    closeHotel: () => set({ selectedHotel: null }),

    setSearchParams: (params) => {
        set((state) => {
            const newParams = { ...state.searchParams, ...params };
            const term = newParams.term.toLowerCase().trim();
            const filtered = allHotels.filter(hotel =>
                hotel.name.toLowerCase().includes(term) ||
                hotel.location.toLowerCase().includes(term) ||
                hotel.amenities.some(a => a.toLowerCase().includes(term))
            );

            return { searchParams: newParams, filteredHotels: filtered };
        });
    }
});
