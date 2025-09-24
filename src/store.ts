import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slice/ex1";
import numberReducer from "./slice/ex2";
import themeReducer from "./slice/ex3";
import viewReducer from "./slice/ex4";
import languageReducer from "./slice/ex6";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    numbers: numberReducer,
    theme: themeReducer,
    view: viewReducer,
    language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
