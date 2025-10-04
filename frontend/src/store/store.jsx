import { configureStore } from '@reduxjs/toolkit'
import userReducer from './reducers/UserReducer'
import captainReducer from './reducers/CaptainReducer'

export const store = configureStore({
  reducer: {
   userReducer:userReducer,
   captainReducer:captainReducer
  
  },
})