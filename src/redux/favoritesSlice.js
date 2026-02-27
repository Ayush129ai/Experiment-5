import { createSlice } from '@reduxjs/toolkit'

const initialState = []

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      // Check if item already exists
      if (!state.some(fav => fav.id === action.payload.id)) {
        state.push(action.payload)
      }
    },
    removeFavorite: (state, action) => {
      return state.filter(fav => fav.id !== action.payload)
    },
    clearFavorites: (state) => {
      return []
    }
  }
})

export const { addFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
