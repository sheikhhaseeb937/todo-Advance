import { configureStore } from "@reduxjs/toolkit";
import { createTodo } from "./todoSlice.ts";




export const store  = configureStore({
    reducer: {
        Todo:createTodo.reducer
    }
})


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;