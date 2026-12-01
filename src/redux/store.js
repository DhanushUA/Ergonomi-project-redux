
import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';

const store = configureStore({
    reducer: {
        productReducer,
         cartReducer,
        wishlistReducer
    }
});

store.subscribe(() => {
    const state = store.getState();

    localStorage.setItem(
        'cart',
        JSON.stringify(state.cartReducer.cartItems)
    );

    localStorage.setItem(
        'wishlist',
        JSON.stringify(state.wishlistReducer.wishlistItems)
    );
});






export default store;
