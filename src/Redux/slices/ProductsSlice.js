import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { usersProductApi } from '../../api/ProductsApi';


export const fetchProducts = createAsyncThunk (
     'products/fetchProducts',
       async (_, thunkAPI) => {
    try {
      const response = await usersProductApi.getAll();
      const payload = response.data?.data?.data ?? [];
      return Array.isArray(payload) ? payload : [];
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch products';
      return thunkAPI.rejectWithValue(errorMessage);
    }
  }
);

const initialState = {
  data: [],
   loading: false,
  error: null,
};


const productsSlice = createSlice({

name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder)=>{
      builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
        .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch products';
      });
  }

})

export default productsSlice.reducer;