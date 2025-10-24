    import { createSlice } from "@reduxjs/toolkit";

    const todoSlice = createSlice({
    name: "todo",
    initialState: {
        todos: [],
        complet: [],
    },
    reducers: {
        addTodo: (state, action) => {
            const { description, title } = action.payload;
        state.todos.push({ id: Date.now(), description:description ,title:title});
        },
        complete: (state, action) => {
        const todoToComplete = state.todos.find(todo => todo.id === action.payload.id);
        if (todoToComplete) {
            state.complet.push(todoToComplete);
            state.todos = state.todos.filter(todo => todo.id !== action.payload.id);
        }
        },
        edittodo: (state, action) => {
        const { id, description, title } = action.payload;
        const to = state.todos.find((todo) => todo.id === id);
        if (to) {
            to.description = description;
            to.title = title;
        }
        },
        deleteTodo: (state, action) => {
        const { id } = action.payload;
        state.todos = state.todos.filter((todo) => todo.id !== id);
        },
        deleteTodocomplet: (state, action) => {
        const { id } = action.payload;
        state.complet = state.complet.filter((todo) => todo.id !== id);
        },
        cleartodo: (state, action) => {
        state.todos = [];
        },
        clearcomplet: (state, action) => {
        state.complet = [];
        },

    },
    });
    export const { addTodo, complete, edittodo, cleartodo, clearcomplet, deleteTodo, deleteTodocomplet } = todoSlice.actions;
    export default todoSlice.reducer;
