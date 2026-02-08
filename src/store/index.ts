import { configureStore } from '@reduxjs/toolkit';
import officeReducer from './officeSlice';

export const store = configureStore({
  reducer: {
    office: officeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
