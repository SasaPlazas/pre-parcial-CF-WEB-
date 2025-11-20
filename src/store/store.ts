import { configureStore } from "@reduxjs/toolkit";
import characterReducer from "./slices/characterSlice";
import authReducer from "./slices/authSlice";
import { fetchRickandMortyAPI } from "../services/fetchRickandMorty";

export const store = configureStore({
  reducer: {
    [fetchRickandMortyAPI.reducerPath]: fetchRickandMortyAPI.reducer,
    characters: characterReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(fetchRickandMortyAPI.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
