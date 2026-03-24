import userReducer from './user.reducer';
import loaderReducer from './loader.reducer';
import themeReducer from './theme.reducer';

export const commonReducers = {
  user: userReducer,
  loader: loaderReducer,
  theme: themeReducer,
};
