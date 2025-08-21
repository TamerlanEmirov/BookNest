import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import bookReducer from "./slices/bookSlice";
import searchReducer from "./slices/searchSlice";
import favoritesReducer from "./slices/favoritesSlice";
import categoryReducer from "./slices/categorySlice";
import ordersReducer from "./slices/ordersSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    books: bookReducer,
    search: searchReducer,
    favorites: favoritesReducer,
        category: categoryReducer,
          orders: ordersReducer,


  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
