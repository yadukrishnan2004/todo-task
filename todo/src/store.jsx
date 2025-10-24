import { configureStore } from "@reduxjs/toolkit";
import todoss from './slice'
export const store = configureStore({
    reducer: {
        todo: todoss,
    }
});
