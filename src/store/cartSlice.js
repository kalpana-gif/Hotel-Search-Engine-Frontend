
export const createCartSlice = (set) => ({
    cart: [],
    isCartOpen: false,
    toggleCart: (isOpen) => set({ isCartOpen: isOpen }),
    addToCart: (hotel) => set((state) => {
        if (state.cart.some(item => item.id === hotel.id)) return state;
        return {
            cart: [...state.cart, hotel],
            isCartOpen: true
        };
    }),
    removeFromCart: (hotelId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== hotelId)
    })),
    clearCart: () => set({ cart: [] }),
});
