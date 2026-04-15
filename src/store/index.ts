import { configureStore } from '@reduxjs/toolkit';
import settingsReducer from './settingsSlice';
import contributorsReducer from './contributorsSlice';

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
    contributors: contributorsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;