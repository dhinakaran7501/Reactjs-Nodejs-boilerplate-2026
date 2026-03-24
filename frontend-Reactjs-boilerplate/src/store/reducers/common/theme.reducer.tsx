import { createSlice } from '@reduxjs/toolkit';
import { loadFromLocalStorage, saveToLocalStorage } from '../../../utils/helpers';

const savedColor = loadFromLocalStorage('themeColor') || 'default';
const savedMode = loadFromLocalStorage('themeMode') || 'light';

const initialState = {
  color: savedColor,
  mode: savedMode,
};

const { actions, reducer } = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setColor: (state, action: { payload: string }) => {
      state.color = action.payload;
      saveToLocalStorage('themeColor', state.color);
      document.documentElement.setAttribute('data-theme', `${state.mode}-${state.color}`);
    },
    toggleMode: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      saveToLocalStorage('themeMode', state.mode);
      document.documentElement.setAttribute('data-theme', `${state.mode}-${state.color}`);
    },
  },
});

export const { setColor, toggleMode } = actions;
export default reducer;
