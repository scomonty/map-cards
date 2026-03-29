
import { configureStore } from '@reduxjs/toolkit';
import mapReducer from './features/cards/cardSlice';

export const store = configureStore({
  reducer: {
    map: mapReducer,
  },
});