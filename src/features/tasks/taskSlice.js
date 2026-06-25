import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    items: [],

};
const taskSlice = createSlice(
    {
        name: "tasks",
        initialState,
        reducers: {
            addTask: (state, action) => {
                state.items.push({
                    id: Date.now(),
                    title: action.payload,
                    completed: false
                });
            },
            deleteTask: (state, action) => {
                state.items = state.items.filter(
                    (todo) => todo.id !== action.payload
                );
            },
            toggleTask: (state, action) => {
                const todo = state.items.find((item) => item.id === action.payload);
                if (todo) {
                    todo.completed = !todo.completed;
                }
            }
        },
    }
);
export const { addTask, deleteTask, toggleTask } = taskSlice.actions;
export default taskSlice.reducer;

