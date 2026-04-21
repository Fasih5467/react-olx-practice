import { combineReducers, configureStore } from '@reduxjs/toolkit'
import cartSlice from './cartSlice';
import userSlice from './userSlice';


const rootReducer = combineReducers({
    cart : cartSlice.reducer,
    user : userSlice.reducer

})
const Store = configureStore({
  reducer: rootReducer,
  
});

export default Store;