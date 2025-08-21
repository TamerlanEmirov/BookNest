import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CategoryState = {
  selected: string;
};

const initialState: CategoryState = {
  selected: "",
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selected = action.payload;
    },
    clearCategory: (state) => {
      state.selected = "";
    },
  },
});

export const { setCategory, clearCategory } = categorySlice.actions;
export default categorySlice.reducer;
