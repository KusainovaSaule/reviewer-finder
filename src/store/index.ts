import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import settingsReducer, { setLogin, setRepo, setBlacklist } from './settingsSlice';
import contributorsReducer from './contributorsSlice';

const settingsMiddleware = createListenerMiddleware();

settingsMiddleware.startListening({
  actionCreator: setLogin,
  effect: async (_, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    localStorage.setItem('reviewerSettings', JSON.stringify(state.settings));
  },
});

settingsMiddleware.startListening({
  actionCreator: setRepo,
  effect: async (_, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    localStorage.setItem('reviewerSettings', JSON.stringify(state.settings));
  },
});

settingsMiddleware.startListening({
  actionCreator: setBlacklist,
  effect: async (_, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    localStorage.setItem('reviewerSettings', JSON.stringify(state.settings));
  },
});

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
    contributors: contributorsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(settingsMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;