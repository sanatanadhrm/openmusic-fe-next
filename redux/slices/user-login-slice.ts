import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserLoginState {
    username: string;
    isLogin: boolean;
}
const initialState = {
    username: '',
    isLogin: false,
}

export const userLoginSlice = createSlice({
    name: 'userLogin',
    initialState,
    reducers: {
        setUserLogin: (state, action: PayloadAction<UserLoginState>) => {
            state.username = action.payload.username;
            state.isLogin = action.payload.isLogin;
        },
        removeUserLogin: (state) => {
            state.username = '';
            state.isLogin = false;
        },
    },
})

export const { setUserLogin, removeUserLogin } = userLoginSlice.actions;
export const userLoginReducer = userLoginSlice.reducer;