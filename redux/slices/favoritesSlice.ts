import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Favorite = {
  id: string;
  name: string;
  author: string;
  price: number;
  image: string;
  description?: string;
};

type FavoritesState = {
  items: Favorite[];
};

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    setFavorites: (state, action: PayloadAction<Favorite[]>) => {
      state.items = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<Favorite>) => {
      const exists = state.items.find((f) => f.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter((f) => f.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("favorites", JSON.stringify(state.items));
      }
    },
    clearFavorites: (state) => {
      state.items = [];
      if (typeof window !== "undefined") {
        localStorage.removeItem("favorites");
      }
    },
  },
});

export const { toggleFavorite, clearFavorites, setFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
