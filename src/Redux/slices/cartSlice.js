import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1";
const STORAGE_KEY = "guest_cart";

function getGuestCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveGuestCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// Fetch Cart
export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) {
    return getGuestCart();
  }
  try {
    const res = await fetch(`${API_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Failed to fetch cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Add to Cart
export const addToCart = createAsyncThunk("cart/addToCart", async ({ product, quantity }, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) {
    const cart = getGuestCart();
    const existing = cart.find((p) => p.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    saveGuestCart(cart);
    return cart;
  }
  try {
    const res = await fetch(`${API_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ productId: product.id, quantity }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Update Quantity
export const updateQuantity = createAsyncThunk("cart/updateQuantity", async ({ productId, quantity }, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) {
    const cart = getGuestCart();
    const existing = cart.find((p) => p.id === productId);
    if (existing) existing.quantity = quantity;
    saveGuestCart(cart);
    return cart;
  }
  try {
    const res = await fetch(`${API_URL}/cart/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quantity }),
    });
    if (!res.ok) throw new Error("Failed to update quantity");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Remove from Cart
export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (productId, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) {
    const cart = getGuestCart().filter((p) => p.id !== productId);
    saveGuestCart(cart);
    return cart;
  }
  try {
    const res = await fetch(`${API_URL}/cart/${productId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to remove from cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Sync Guest Cart
export const syncGuestCart = createAsyncThunk("cart/syncGuestCart", async (_, { getState, dispatch }) => {
  const token = getState().authR.token;
  if (!token) return;
  
  const guestCart = getGuestCart();
  if (guestCart.length > 0) {
    // Clear localStorage immediately to prevent race conditions (e.g. React StrictMode double effects)
    // where the second effect reads the same items before the first one finishes uploading them.
    localStorage.removeItem(STORAGE_KEY);
    
    for (const item of guestCart) {
      await dispatch(addToCart({ product: item, quantity: item.quantity }));
    }
  }
  
  await dispatch(fetchCart());
});


const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCart.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCart.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchCart.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      
      // Add
      .addCase(addToCart.fulfilled, (state, action) => { state.items = action.payload; })
      // Update
      .addCase(updateQuantity.fulfilled, (state, action) => { state.items = action.payload; })
      // Remove
      .addCase(removeFromCart.fulfilled, (state, action) => { state.items = action.payload; })
  },
});

export const selectCartItems = (state) => state.cartR.items;
export const selectCartLoading = (state) => state.cartR.loading;
export const selectTotalItems = (state) => state.cartR.items.reduce((sum, item) => sum + (item.quantity || 0), 0);
export const selectCartTotal = (state) => state.cartR.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

export default cartSlice.reducer;
