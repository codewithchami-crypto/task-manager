import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    tasks: [],

};
const taskSlice = createSlice(
    {
        name: "tasks",
        initialState,
        reducers: {
            addTask: (state, action) => {
                state.tasks.push({
                    id: Date.now(),
                    title: action.payload,
                    completed: false
                });
            }
        },
    }
);
export const { addTask } = taskSlice.actions;
export default taskSlice.reducer;

