import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  login: string;
  repo: string;
  blacklist: string[];
}

const loadSettingsFromStorage = (): SettingsState => {
  const saved = localStorage.getItem('reviewerSettings');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return { login: '', repo: '', blacklist: [] };
    }
  }
  return { login: '', repo: '', blacklist: [] };
};

const initialState: SettingsState = loadSettingsFromStorage();

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLogin: (state, action: PayloadAction<string>) => {
      state.login = action.payload;
      localStorage.setItem('reviewerSettings', JSON.stringify(state));
    },
    setRepo: (state, action: PayloadAction<string>) => {
      const repo = action.payload;
      if (repo && !repo.match(/^[\w.-]+\/[\w.-]+$/)) {
        console.error('Неверный формат репозитория');
        return;
      }
      state.repo = repo;
      localStorage.setItem('reviewerSettings', JSON.stringify(state));
    },
    setBlacklist: (state, action: PayloadAction<string[]>) => {
      state.blacklist = action.payload;
      localStorage.setItem('reviewerSettings', JSON.stringify(state));
    },
    loadFromStorage: (state) => {
      const saved = loadSettingsFromStorage();
      state.login = saved.login;
      state.repo = saved.repo;
      state.blacklist = saved.blacklist;
    },
  },
});

export const { setLogin, setRepo, setBlacklist, loadFromStorage } = settingsSlice.actions;
export default settingsSlice.reducer;