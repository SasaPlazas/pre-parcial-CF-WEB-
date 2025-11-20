import { createSlice } from "@reduxjs/toolkit";

export type UserType = "admin" | "user";

interface AuthState {
    userType: UserType,
};

const initialState: AuthState = {
    userType: "user",
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        toggleUserType: (state) => {
            state.userType = state.userType === "user" ? "admin" : "user";
        },
    },
});

export const { toggleUserType } = authSlice.actions;
export default authSlice.reducer;