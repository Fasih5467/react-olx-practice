import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: '',
    },
    reducers: {
      addUser:(state , data)=> {
        state.user = data.payload;
      },
      removeUser:(state , data)=> {
        state.item = [];
      },
    },
  });

export const { addUser ,removeUser } = userSlice.actions;
export default userSlice;