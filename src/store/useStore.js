import { create } from 'zustand';
import { createThemeSlice } from './themeSlice';
import { createHotelSlice } from './hotelSlice';
import { createCartSlice } from './cartSlice';
import { createAuthSlice } from './authSlice';

const useStore = create((...a) => ({
    ...createThemeSlice(...a),
    ...createHotelSlice(...a),
    ...createCartSlice(...a),
    ...createAuthSlice(...a),
}));

export default useStore;
