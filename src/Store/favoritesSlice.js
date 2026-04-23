import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: []
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const character = action.payload;
      const index = state.items.findIndex(item => item.id === character.id);
      if (index >= 0) {
        // Si ya está, lo saca (quitar de favoritos)
        state.items.splice(index, 1);
      } else {
        // Si no está, lo agrega
        state.items.push(character);
      }
    }
  }
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;