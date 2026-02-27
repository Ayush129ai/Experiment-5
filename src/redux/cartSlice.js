import { createSlice } from '@reduxjs/toolkit'

const initialState = []

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      // Check if item already exists
      const existingItem = state.find(item => item.id === action.payload.id)
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1
      } else {
        state.push({
          ...action.payload,
          quantity: action.payload.quantity || 1
        })
      }
    },
    removeItem: (state, action) => {
      return state.filter(item => item.id !== action.payload)
    },
    updateQty: (state, action) => {
      const item = state.find(item => item.id === action.payload.id)
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity)
      }
    },
    clearCart: (state) => {
      return []
    }
  }
})

export const { addItem, removeItem, updateQty, clearCart } = cartSlice.actions
export default cartSlice.reducer
