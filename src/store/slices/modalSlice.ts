import { createSlice } from "@reduxjs/toolkit";

interface ModalState {
  isSignInOpen: boolean;
  isSignUpOpen: boolean;
  isUpgradeOpen: boolean;
}

const initialState: ModalState = {
  isSignInOpen: false,
  isSignUpOpen: false,
  isUpgradeOpen: false,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openSignIn: (state) => {
      state.isSignInOpen = true;
      state.isSignUpOpen = false;
    },
    closeSignIn: (state) => {
      state.isSignInOpen = false;
    },
    openSignUp: (state) => {
      state.isSignUpOpen = true;
      state.isSignInOpen = false;
    },
    closeSignUp: (state) => {
      state.isSignUpOpen = false;
    },
    openUpgrade: (state) => {
      state.isUpgradeOpen = true;
    },
    closeUpgrade: (state) => {
      state.isUpgradeOpen = false;
    },
  },
});

export const { openSignIn, closeSignIn, openSignUp, closeSignUp, openUpgrade, closeUpgrade } =
  modalSlice.actions;
export default modalSlice.reducer;
