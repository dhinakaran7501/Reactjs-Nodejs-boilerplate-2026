import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: {
    email: 'dummy@gmail.com',
    password: 'Dummy@123',
  },
};

const { actions, reducer } = createSlice({
  name: 'user',
  initialState,
  reducers: {
    storeLoginUserData: (state, action) => {
      const data = action?.payload;
      state.userData = data;
    },
  },
});

export const { storeLoginUserData } = actions;
export default reducer;
