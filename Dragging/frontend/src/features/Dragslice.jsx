import { createSlice } from "@reduxjs/toolkit";
// import { act } from "react";

const initialState = {
    items: [
        {id: 1, name: "Button"},
        {id: 2, name: "Input"},
        {id: 3, name: "Form"}
    ],
    sections: []
};

const dragSlice = createSlice({
    name : "drag",
    initialState,
    reducers: {
        moveDroparea:(state, action) => {
            const item = action.payload;
            state.items = state.items.filter(i => i.id !== item.id);
            state.sections.push(item);
        },
        moveSideBar:(state, action) => {
            const item = action.payload;
            state.sections = state.sections.filter(i => i.id !== item.id);
            state.items.push(item);
        }
    }
});


export const {moveDroparea, moveSideBar} = dragSlice.actions;
export default dragSlice.reducer;