
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// API call
export const getAllProducts = createAsyncThunk(
    'products/getAllProducts',
    async () => {
        const response = await axios.get('http://localhost:3000/products');
        return response.data;
    }
);

// Initial state
const initialState = {
    products: [],
    loading: false,
    error: null
};

// Product slice
const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(getAllProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getAllProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })

            .addCase(getAllProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default productSlice.reducer;
