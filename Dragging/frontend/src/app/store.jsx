import { configureStore } from "@reduxjs/toolkit";
import dragReducer from "../features/Dragslice";

const store = configureStore({
    reducer: {
        drag: dragReducer
    }
});

export default store;
