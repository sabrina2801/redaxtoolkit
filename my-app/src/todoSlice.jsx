import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    data: [
      {
        id: 1,
        title: "name 1",
        completed: false 
      },
      {
        id: 2, 
        title: "name 2", 
        completed: true 
      },
      {
        id: 3, 
        title: "name 3", 
        completed: false 
      },
    ],
    cnt: 0,
  },
  
  reducers: {
    deleteItem: (state, action) => {
      state.data = state.data.filter((item) => item.id !== action.payload);
    },

    addItem: (state, action) => {
      const maxId = state.data.reduce((max, item) => (item.id > max ? item.id : max), 0);
      const newItem = {
        id: maxId + 1,
        title: action.payload,
        completed: false,
      };
      state.data.push(newItem);
    },

    // ✅ Добавляем редактирование
    editItem: (state, action) => {
      const { id, title, completed } = action.payload;
      const item = state.data.find(item => item.id === id);
      if (item) {
        item.title = title;
        item.completed = completed;
      }
    },
  },
});

export const { deleteItem, addItem, editItem } = counterSlice.actions;
export default counterSlice.reducer;