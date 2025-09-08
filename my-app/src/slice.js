import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './todoSlice.jsx'; 

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store; 
