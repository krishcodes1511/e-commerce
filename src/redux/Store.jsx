import { configureStore } from '@reduxjs/toolkit' 
import Cart from '../pages/cart/Cart'
import cartSlice from "./CartSlice"

export const store = configureStore({
  reducer: {
      Cart: cartSlice
  },
  devTools:true
})
