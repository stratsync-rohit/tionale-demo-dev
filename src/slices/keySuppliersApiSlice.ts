import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

export interface KeySupplier {
  supplier_code: { value: string; title: string };
}

interface KeySuppliersState {
  data: KeySupplier[];
  loading: boolean;
  error: string | null;
}

const initialState: KeySuppliersState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchKeySuppliers = createAsyncThunk<KeySupplier[], string>(
  'keySuppliers/fetch',
  async (brand, { rejectWithValue }) => {
    try {
      const res = await api.get(`/brand/${brand}/key_suppliers`);
      return res.data.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.msg || 'Failed to fetch key suppliers');
    }
  }
);

const keySuppliersSlice = createSlice({
  name: 'keySuppliersApi',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchKeySuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKeySuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchKeySuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default keySuppliersSlice.reducer;
