import {configureStore} from "@reduxjs/toolkit";
import {dishesReducer} from "../store/dishesSlice.ts";

export const store = configureStore({
    reducer: {
        dishesReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;