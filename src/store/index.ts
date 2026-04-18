import { configureStore } from '@reduxjs/toolkit';
import settingsReducer, { setLogin, setRepo, setBlacklist } from './settingsSlice';
import contributorsReducer from './contributorsSlice';

const settingsMiddleware = (store: any) => (next: any) => (action: any) => {
  const result = next(action);
  
  if ([setLogin.type, setRepo.type, setBlacklist.type].includes(action.type)) {
    const state = store.getState();
    localStorage.setItem('reviewerSettings', JSON.stringify(state.settings));
  }
  
  return result;
};

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
    contributors: contributorsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(settingsMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;