import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'item',
    initialState: {
        item: [],
    },
    reducers: {
      updataItem:(state , data)=> {
        state.item = data.payload;
      
      },
    },
  });

export const { updataItem } = cartSlice.actions;
export default cartSlice;