
import { createSlice } from '@reduxjs/toolkit';

// Load cart data from LocalStorage
const savedCart = JSON.parse(localStorage.getItem('cart')) || [];

const cartSlice = createSlice({
    name: 'cart',

    initialState: {
        cartItems: savedCart
    },

    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;

            const existingProduct = state.cartItems.find(
                item => item.id === product.id
            );

            if (existingProduct) {
                existingProduct.quantity += product.quantity || 1;
            } else {
                state.cartItems.push({
                    ...product,
                    quantity: product.quantity || 1
                });
            }

            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },

        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                item => item.id !== action.payload
            );

            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },

        incrementQuantity: (state, action) => {
            const product = state.cartItems.find(
                item => item.id === action.payload
            );

            if (product) {
                product.quantity++;
            }

            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },

        decrementQuantity: (state, action) => {
            const product = state.cartItems.find(
                item => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity--;
            }

            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },

        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cart');
        }
    }
});

export const {
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
