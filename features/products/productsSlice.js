import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { baseUrl } from '../../shared/baseURL';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch(baseUrl + 'products');
    if (!response.ok) throw new Error('Unable to fetch products');
    return await response.json();
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: { 
    isLoading: true, 
    errMess: null, 
    productsArray: [],
    salesArray: [] 
  },
  reducers: {
    addProduct: (state, action) => {
      state.productsArray.push(action.payload);
    },
    sellProduct: (state, action) => {
      const { productId, quantity } = action.payload;
      const product = state.productsArray.find(p => p.id === productId);
      if (!product) return;

      const totalSold = state.salesArray
        .filter(s => s.productId === productId)
        .reduce((acc, s) => acc + s.quantity, 0);

      const available = product.quantity - totalSold;
      const sellQuantity = Math.min(quantity, available);
      if (sellQuantity <= 0) return;

      const existingSale = state.salesArray.find(s => s.productId === productId);
      if (existingSale) {
        existingSale.quantity += sellQuantity;
      } else {
        state.salesArray.push({
          productId,
          quantity: sellQuantity,
          salePrice: product.price,
          date: new Date().toISOString(),
        });
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.isLoading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.errMess = null;
        state.productsArray = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.errMess = action.error ? action.error.message : 'Fetch failed';
      });
  }
});

export const { addProduct, sellProduct } = productsSlice.actions;
export const productsReducer = productsSlice.reducer;
