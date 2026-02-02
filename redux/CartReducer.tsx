import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

export const CartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: [] as CartItem[],
  },
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, "quantity">>) => {
      const itemPresent = state.cart.find(item => item.id === action.payload.id);
      if (itemPresent) {
        itemPresent.quantity++;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    incrementQuantity: (state, action: PayloadAction<string>) => {
      const itemPresent = state.cart.find(item => item.id === action.payload);
      if (itemPresent) itemPresent.quantity++;
    },
    decrementQuantity: (state, action: PayloadAction<string>) => {
      const itemPresent = state.cart.find(item => item.id === action.payload);
      if (itemPresent && itemPresent.quantity > 1) itemPresent.quantity--;
    },
  },
});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity } =
  CartSlice.actions;

export default CartSlice.reducer;
