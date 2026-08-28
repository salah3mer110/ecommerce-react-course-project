import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminProductsApi, adminOrdersApi } from '../../api/adminApi';

// Response shapes below are copied straight from productcontroller.js —
// they are NOT consistent with each other (this is the real backend's
// behavior, not a mistake here):
//   getAllProducts  -> { data: { data: [...] }, pagination }
//   insertProduct   -> { data: { data: "inserted Succfuly" } }  (a message, not the product!)
//   updateProduct   -> { data: { data: updatedProduct } }
//   deleteProduct   -> { data: { data: "Product deleted successfully" } }
//   customersOrders -> [...]  (raw array, no wrapper at all)
//   updateOrderStatus -> { message, data: updatedOrder }  (data is the order directly)

function errorMessage(error, fallback) {
  return error.response?.data?.message || error.message || fallback;
}

export const fetchAdminProducts = createAsyncThunk(
  'admin/fetchProducts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await adminProductsApi.getAll(params);
      const payload = response.data?.data?.data;
      return Array.isArray(payload) ? payload : [];
    } catch (error) {
      return rejectWithValue(errorMessage(error, 'Failed to fetch products'));
    }
  },
);

// insertProduct doesn't return the created product, just a success message —
// so after creating, re-fetch the list instead of trying to splice in a
// payload that doesn't exist.
export const createProduct = createAsyncThunk(
  'admin/createProduct',
  async (product, { rejectWithValue, dispatch }) => {
    try {
      await adminProductsApi.create(product);
      await dispatch(fetchAdminProducts({ limit: 100 })).unwrap();
      return true;
    } catch (error) {
      // Known backend bug (Mvc/Controllers/productcontroller.js insertProduct):
      // it does `res.body.msg = "inserted Succfuly"`, but `res.body` doesn't
      // exist on Express's response object, so that line always throws —
      // AFTER the product has already been saved to MongoDB. The catch block
      // then sends back a misleading 500 ("this Product already inserted")
      // even on a totally successful insert. We can't fix their file from
      // here, so instead: re-fetch and check whether the product is actually
      // there. If it is, treat this as success rather than showing a false
      // error. If it isn't, this really did fail and we show the real error.
      try {
        const refreshed = await dispatch(fetchAdminProducts({ limit: 100 })).unwrap();
        const reallyExists = refreshed.some((p) => String(p.id) === String(product.id));
        if (reallyExists) return true;
      } catch {
        // fall through to the error below
      }
      return rejectWithValue(errorMessage(error, 'Failed to create product'));
    }
  },
);

export const updateProduct = createAsyncThunk(
  'admin/updateProduct',
  async ({ id, changes }, { rejectWithValue }) => {
    try {
      const response = await adminProductsApi.update(id, changes);
      return response.data?.data?.data ?? null;
    } catch (error) {
      return rejectWithValue(errorMessage(error, 'Failed to update product'));
    }
  },
);

export const deleteProduct = createAsyncThunk(
  'admin/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await adminProductsApi.remove(id);
      return id;
    } catch (error) {
      return rejectWithValue(errorMessage(error, 'Failed to delete product'));
    }
  },
);

export const fetchOrders = createAsyncThunk(
  'admin/fetchOrders',
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminOrdersApi.getAll();
      const all = Array.isArray(response.data) ? response.data : [];
      // The backend returns every cart, not just placed orders — keep only
      // ones that were actually checked out.
      return all.filter((cart) => cart.isOrder);
    } catch (error) {
      return rejectWithValue(errorMessage(error, 'Failed to fetch orders'));
    }
  },
);

export const updateOrderStatus = createAsyncThunk(
  'admin/updateOrderStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await adminOrdersApi.updateStatus(id, status);
      return response.data?.data ?? { id, status };
    } catch (error) {
      return rejectWithValue(errorMessage(error, 'Failed to update order status'));
    }
  },
);

const initialState = {
  products: { data: [], loading: false, saving: false, error: null },
  orders: { data: [], loading: false, updatingId: null, error: null },
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.products.error = null;
      state.orders.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Products
      .addCase(fetchAdminProducts.pending, (state) => {
        state.products.loading = true;
        state.products.error = null;
      })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.products.loading = false;
        state.products.data = action.payload;
      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.products.loading = false;
        state.products.error = action.payload;
      })
      .addCase(createProduct.pending, (state) => {
        state.products.saving = true;
        state.products.error = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.products.saving = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.products.saving = false;
        state.products.error = action.payload;
      })
      .addCase(updateProduct.pending, (state) => {
        state.products.saving = true;
        state.products.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.products.saving = false;
        const updated = action.payload;
        if (!updated) return;
        const index = state.products.data.findIndex((item) => item.id === updated.id);
        if (index !== -1) state.products.data[index] = updated;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.products.saving = false;
        state.products.error = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products.data = state.products.data.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.products.error = action.payload;
      })
      // Orders
      .addCase(fetchOrders.pending, (state) => {
        state.orders.loading = true;
        state.orders.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders.loading = false;
        state.orders.data = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.orders.loading = false;
        state.orders.error = action.payload;
      })
      .addCase(updateOrderStatus.pending, (state, action) => {
        state.orders.updatingId = action.meta.arg.id;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.orders.updatingId = null;
        const order = state.orders.data.find((item) => item.id === action.payload.id);
        if (order) order.status = action.payload.status;
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.orders.updatingId = null;
        state.orders.error = action.payload;
      });
  },
});

export const { clearAdminError } = adminSlice.actions;

export const selectAdminProducts = (state) => state.adminR.products.data;
export const selectAdminProductsLoading = (state) => state.adminR.products.loading;
export const selectAdminProductsSaving = (state) => state.adminR.products.saving;
export const selectAdminProductsError = (state) => state.adminR.products.error;

export const selectAdminOrders = (state) => state.adminR.orders.data;
export const selectAdminOrdersLoading = (state) => state.adminR.orders.loading;
export const selectAdminOrdersUpdatingId = (state) => state.adminR.orders.updatingId;
export const selectAdminOrdersError = (state) => state.adminR.orders.error;

export default adminSlice.reducer;
