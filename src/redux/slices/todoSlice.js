import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    todo: [{ id: 1, text: "Hii" }],
  },
  reducers: {
    addTodo: (state, action) => {
      state.todo.push({
        id: nanoid(),
        text: action.payload,
      });
    },

    removeTodo: (state, action) => {
      state.todo = state.todo.filter(
        (t) => t.id !== action.payload
      );
    },

    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todo.find((t) => t.id === id);
      if (todo) {
        todo.text = text;
      }
    },
  },
});

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
