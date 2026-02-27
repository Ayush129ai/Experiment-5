import { createContext, useReducer, useCallback } from 'react'

export const AppContext = createContext()

// Initial state - Now only manages theme, user profile, and notifications
// Cart and favorites are managed by Redux (Experiment 5)
const initialState = {
  theme: 'light',
  userProfile: {
    name: 'John Doe',
    email: 'john@example.com',
    joinDate: '2024-01-15',
    avatar: '👤'
  },
  notifications: 0
}

// Reducer function
export const appReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
      }

    case 'INCREMENT_NOTIFICATIONS':
      return {
        ...state,
        notifications: state.notifications + 1
      }

    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: 0
      }

    case 'UPDATE_PROFILE':
      return {
        ...state,
        userProfile: { ...state.userProfile, ...action.payload }
      }

    default:
      return state
  }
}

// Context Provider Component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Memoized action creators for convenience
  const toggleTheme = useCallback(() => {
    dispatch({ type: 'TOGGLE_THEME' })
  }, [])

  const incrementNotifications = useCallback(() => {
    dispatch({ type: 'INCREMENT_NOTIFICATIONS' })
  }, [])

  const clearNotifications = useCallback(() => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' })
  }, [])

  const updateProfile = useCallback((profileData) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: profileData })
  }, [])

  const value = {
    state,
    dispatch,
    toggleTheme,
    incrementNotifications,
    clearNotifications,
    updateProfile
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
