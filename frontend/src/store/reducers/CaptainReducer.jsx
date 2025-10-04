import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: null,
  loading: false,
  error: null,
};

export const captainSlice = createSlice({
  name: "captain",
  initialState,
  reducers: {
    requestStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    requestSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    requestFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearUser: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
});

export const { requestStart, requestSuccess, requestFail, clearUser } =
  captainSlice.actions;
export default captainSlice.reducer;
