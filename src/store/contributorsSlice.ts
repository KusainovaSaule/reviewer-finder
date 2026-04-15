import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

interface Contributor {
  id: number;
  login: string;
  avatar_url: string;
  contributions: number;
}

interface ContributorsState {
  items: Contributor[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ContributorsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchContributors = createAsyncThunk(
  'contributors/fetchContributors',
  async (repo: string, { rejectWithValue }) => {
    if (!repo || !repo.includes('/')) {
      return rejectWithValue('Неверный формат репозитория. Используйте owner/repo');
    }

    try {
      const response = await fetch(
        `https://api.github.com/repos/${repo}/contributors?per_page=100`
      );

      if (!response.ok) {
        if (response.status === 404) {
          return rejectWithValue('Репозиторий не найден');
        }
        if (response.status === 403) {
          return rejectWithValue('Превышен лимит запросов к GitHub API. Попробуйте позже.');
        }
        return rejectWithValue(`Ошибка API: ${response.status}`);
      }

      const data = await response.json();
      
      if (!Array.isArray(data)) {
        return rejectWithValue('Некорректный ответ от API');
      }

      return data as Contributor[];
    } catch (error) {
      return rejectWithValue('Ошибка сети. Проверьте подключение к интернету.');
    }
  }
);

const contributorsSlice = createSlice({
  name: 'contributors',
  initialState,
  reducers: {
    clearContributors: (state) => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContributors.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchContributors.fulfilled, (state, action: PayloadAction<Contributor[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchContributors.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string || 'Произошла ошибка';
        state.items = [];
      });
  },
});

export const { clearContributors } = contributorsSlice.actions;
export default contributorsSlice.reducer;