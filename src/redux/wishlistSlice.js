
import { createSlice } from '@reduxjs/toolkit';

const savedWishlist = JSON.parse(
    localStorage.getItem('wishlist') || '[]'
);

const wishlistSlice = createSlice({
    name: 'wishlist',

    initialState: {
        wishlistItems: savedWishlist
    },

    reducers: {
        addToWishlist: (state, action) => {
            const product = action.payload;

            const exists = state.wishlistItems.find(
                item => item.id === product.id
            );

            if (!exists) {
                state.wishlistItems.push(product);
            }
        },

        removeFromWishlist: (state, action) => {
            state.wishlistItems = state.wishlistItems.filter(
                item => item.id !== action.payload
            );
        }
    }
});

export const { addToWishlist, removeFromWishlist } =
    wishlistSlice.actions;

export default wishlistSlice.reducer;
