import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type OrderItem = {
  id: string;
  name: string;
  author: string;
  price: number;
  image: string;
  description?: string;
  quantity: number;
};

export type PaymentInfo = {
  cardNumber: string;
  fullName: string;
  address: string;
  city: string;
  zip: string;
};

export type Order = {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  payment?: PaymentInfo;
};

type OrdersState = {
  items: Order[];
};

// LocalStorage-dən oxuma
const loadOrders = (): Order[] => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("orders");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((order: any) => ({
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
      }));
    }
  }
  return [];
};

const initialState: OrdersState = {
  items: loadOrders(),
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.items.push(action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("orders", JSON.stringify(state.items));
      }
    },
    removeOrder: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((order) => order.id !== action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("orders", JSON.stringify(state.items));
      }
    },
    clearOrders: (state) => {
      state.items = [];
      if (typeof window !== "undefined") {
        localStorage.removeItem("orders");
      }
    },
  },
});

export const { addOrder, removeOrder, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
