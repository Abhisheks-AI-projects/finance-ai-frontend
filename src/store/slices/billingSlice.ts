import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";

interface Payment {
  id: string;
  amount: number;
  status: string;
  created_at: string;
}

export interface OrderData {
  razorpay_key_id: string;
  amount: number;
  currency: string;
  order_id: string;
}

interface BillingState {
  plan: string | null;
  planExpiresAt: string | null;
  payments: Payment[];
  loading: boolean;
  resetting: boolean;
  orderLoading: boolean;
}

const initialState: BillingState = {
  plan: null,
  planExpiresAt: null,
  payments: [],
  loading: false,
  resetting: false,
  orderLoading: false,
};

export const fetchBilling = createAsyncThunk(
  "billing/fetchBilling",
  async () => {
    const response = await api.get("/subscription/payments");
    return response.data;
  }
);

export const createOrder = createAsyncThunk(
  "billing/createOrder",
  async (plan: string) => {
    const response = await api.post("/subscription/create-order", { plan });
    return response.data as OrderData;
  }
);

export const verifyPayment = createAsyncThunk(
  "billing/verifyPayment",
  async (payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) => {
    await api.post("/subscription/verify-payment", payload);
  }
);

export const resetToFree = createAsyncThunk(
  "billing/resetToFree",
  async () => {
    await api.post("/subscription/reset-to-free");
  }
);

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBilling.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBilling.fulfilled, (state, action) => {
        state.loading = false;
        state.plan = action.payload.plan;
        state.planExpiresAt = action.payload.plan_expires_at;
        state.payments = action.payload.payments;
      })
      .addCase(fetchBilling.rejected, (state) => {
        state.loading = false;
      })
      .addCase(createOrder.pending, (state) => {
        state.orderLoading = true;
      })
      .addCase(createOrder.fulfilled, (state) => {
        state.orderLoading = false;
      })
      .addCase(createOrder.rejected, (state) => {
        state.orderLoading = false;
      })
      .addCase(resetToFree.pending, (state) => {
        state.resetting = true;
      })
      .addCase(resetToFree.fulfilled, (state) => {
        state.resetting = false;
        state.plan = "free";
        state.planExpiresAt = null;
      })
      .addCase(resetToFree.rejected, (state) => {
        state.resetting = false;
      });
  },
});

export default billingSlice.reducer;
