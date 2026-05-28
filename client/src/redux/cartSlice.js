import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("cart")) || []
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {

    // ADD TO CART

    addToCart: (state, action) => {

      const existingItem =
        state.items.find(
          item => item._id === action.payload._id
        );

      if (existingItem) {

        existingItem.quantity += 1;

      } else {

        state.items.push({
          ...action.payload,
          quantity: 1
        });

      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.items)
      );
    },

    // REMOVE

    removeFromCart: (state, action) => {

      state.items =
        state.items.filter(
          item => item._id !== action.payload
        );

      localStorage.setItem(
        "cart",
        JSON.stringify(state.items)
      );
    },

    // INCREASE

    increaseQty: (state, action) => {

      const item =
        state.items.find(
          i => i._id === action.payload
        );

      if (item) {
        item.quantity += 1;
      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.items)
      );
    },

    // DECREASE

    decreaseQty: (state, action) => {

      const item =
        state.items.find(
          i => i._id === action.payload
        );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.items)
      );
    },

    // CLEAR CART

    clearCart: (state) => {

      state.items = [];

      localStorage.removeItem("cart");
    }

  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;