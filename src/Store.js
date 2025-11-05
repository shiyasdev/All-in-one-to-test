import { configureStore, createSlice } from "@reduxjs/toolkit";

const colorSlice = createSlice({
  name: "color",
  initialState: { value: "red"},
  reducers: {
    ChangeColor: (state, action) => {
      state.value = action.payload;
    },
  },
});

const todoSlice = createSlice({
  name:"todo",
  initialState:[],
  reducers:{
    AddTodo:(state,action) => {
      state.push({id : Date.now() , text : action.payload});
    },
    DeleteTodo:(state,action) => {
      return state.filter(todo => todo.id !== action.payload );
    },
  }
})

export const { ChangeColor } = colorSlice.actions;
export const { AddTodo , DeleteTodo } = todoSlice.actions;

const Store = configureStore({
  reducer: {
    color: colorSlice.reducer,
    todo:todoSlice.reducer,
  },
});

export default Store;