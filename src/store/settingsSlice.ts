import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  login: string;
  repo: string;
  blacklist: string[];
}

const initialState: SettingsState = {
  login: '',
  repo: '',
  blacklist: [],
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLogin: (state, action: PayloadAction<string>) => {
      state.login = action.payload;
    },
    setRepo: (state, action: PayloadAction<string>) => {
      const repo = action.payload;
      if (repo && !repo.match(/^[\w.-]+\/[\w.-]+$/)) {
        console.error('Неверный формат репозитория');
        return;
      }
      state.repo = repo;
    },
    setBlacklist: (state, action: PayloadAction<string[]>) => {
      state.blacklist = action.payload;
    },
  },
});

export const { setLogin, setRepo, setBlacklist } = settingsSlice.actions;
export default settingsSlice.reducer;