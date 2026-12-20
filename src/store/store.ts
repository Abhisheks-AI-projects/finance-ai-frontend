import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import threadReducer from "./slices/threadSlice";
import transactionReducer from "./slices/transactionSlice";
import modalReducer from "./slices/modalSlice";
import billingReducer from "./slices/billingSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    thread: threadReducer,
    transaction: transactionReducer,
    modal: modalReducer,
    billing: billingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
