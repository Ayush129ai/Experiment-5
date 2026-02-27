# Experiment 4: Advanced React Hooks - Complete Implementation ✅

Welcome to the Experiment 4 implementation! This project demonstrates three essential React hooks: `useContext`, `useReducer`, and `useMemo` working together in a fully functional Single Page Application.

## 🎯 Project Overview

This is a React SPA that showcases advanced state management patterns:
- **Global State Management** with Context API
- **Complex State Logic** with useReducer
- **Performance Optimization** with useMemo
- **Responsive Design** with modern styling

## ✨ Features Implemented

### ✅ useContext
- Global application state for theme, user profile, cart, and favorites
- Used in 4+ components (Header, Home, Contact, Analytics)
- Provides clean, prop-drilling-free data access

### ✅ useReducer
- **10+ action types** for complex state management
- Cart operations (add, remove, update quantity, clear)
- Favorites management (add, remove, clear)
- Theme toggle, notifications, and profile updates
- Prevents duplicate items, handles edge cases

### ✅ useMemo
- **3 memoized calculations** for performance optimization
- Cart analytics (total items, total price, average price)
- Favorites statistics (by category breakdown)
- User stats (cart value, favorites count, member days)
- Only recalculates when dependencies change

### ✅ New Analytics Page
- Comprehensive dashboard demonstrating all three hooks
- Interactive cart and favorites management
- Real-time analytics with calculated metrics
- User profile display and settings
- Theme toggle and notification counter

## 📁 Project Structure

```
my-spa/
├── src/
│   ├── context/
│   │   ├── AppContext.jsx              # Context + useReducer implementation
│   │   └── useAppContext.js            # Custom hook for easy access
│   ├── components/
│   │   ├── Header.jsx                  # Shows cart/favorites/theme (uses context)
│   │   ├── Footer.jsx
│   │   └── NotFound.jsx
│   ├── pages/
│   │   ├── Home.jsx                    # Enhanced with context features
│   │   ├── About.jsx
│   │   ├── Contact.jsx                 # Uses context for notifications
│   │   ├── Projects.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Backend.jsx
│   │   ├── Analytics.jsx                # ⭐ NEW - Full hooks demonstration
│   │   └── react-class/
│   │       └── MuiVsBootstrap.jsx
│   ├── App.jsx                         # Wrapped with AppProvider
│   ├── main.jsx                        # Entry point
│   └── index.css
├── public/
├── EXPERIMENT_4_SUMMARY.md             # Detailed feature summary
├── QUICK_REFERENCE.md                  # User guide and how-to
├── CODE_EXAMPLES.md                    # Code snippets and patterns
├── package.json
├── vite.config.js
└── README.md (this file)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation & Setup

```bash
# Navigate to project directory
cd my-spa

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

## 📊 Pages & Routes

| Route | Page | Features |
|-------|------|----------|
| `/` | Home | Welcome, featured product, theme toggle, user stats |
| `/about` | About | About page |
| `/contact` | Contact | Contact form, user profile, notification increment |
| `/projects` | Projects | Project listings |
| `/projects/:id` | Project Details | Individual project details |
| `/backend` | Backend | Backend examples |
| `/analytics` | **Analytics** | **Cart/favorites management, real-time analytics** |
| `/react-class` | React Class | Material UI vs Bootstrap |
| `*` | 404 | Not found page |

**Total Pages: 8** ✅ (Exceeds 3 page requirement)

## 🎓 Learning Outcomes

### useContext
Learn how to:
- Create a global context provider
- Provide state to entire app
- Consume context in multiple components
- Avoid prop drilling
- Structure global state management

**Components using useContext:**
1. Header.jsx - Display cart/favorites/theme
2. Home.jsx - Show user info and featured product
3. Contact.jsx - Display user profile and handle notifications
4. Analytics.jsx - Full state management

### useReducer
Learn how to:
- Implement reducer functions
- Handle multiple related actions
- Manage complex state logic
- Prevent duplicate data
- Handle edge cases

**Reducer Actions (10+):**
- `TOGGLE_THEME` - Switch theme
- `ADD_TO_CART` - Add item, prevent duplicates, update qty
- `REMOVE_FROM_CART` - Delete item
- `UPDATE_CART_QUANTITY` - Change qty
- `CLEAR_CART` - Empty cart
- `ADD_TO_FAVORITES` - Bookmark item
- `REMOVE_FROM_FAVORITES` - Remove bookmark
- `CLEAR_FAVORITES` - Clear all bookmarks
- `INCREMENT_NOTIFICATIONS` - Add notification
- `CLEAR_NOTIFICATIONS` - Reset notifications
- `UPDATE_PROFILE` - Update user info

### useMemo
Learn how to:
- Optimize derived data computation
- Use dependency arrays correctly
- Prevent unnecessary recalculations
- Measure performance improvements
- Combine with other hooks

**Memoized Calculations:**
1. **cartAnalytics** - Total items, total price, average price
2. **favoritesAnalytics** - Total count, breakdown by category
3. **userStats** - Combined statistics for dashboard

## 💡 Key Concepts Demonstrated

### 1. Immutable State Updates
```javascript
// Good ✅
return {
  ...state,
  cart: [...state.cart, newItem]
}

// Bad ❌
state.cart.push(newItem)
return state
```

### 2. Action Creators
```javascript
// Custom action creators memoized with useCallback
const addToCart = useCallback((item) => {
  dispatch({ type: 'ADD_TO_CART', payload: item })
}, [])
```

### 3. Dependency Arrays
```javascript
// Only recalculate when cart changes
const total = useMemo(() => {
  return calculateTotal(state.cart)
}, [state.cart])
```

### 4. Custom Hooks
```javascript
// Easy context access
const { state, toggleTheme } = useAppContext()
```

## 🧪 Testing the Features

### Test useContext
1. Open Home page
2. Click "Toggle Theme" - theme updates everywhere
3. Check header - shows current theme
4. Navigate pages - theme persists

### Test useReducer
1. Add items to cart on Home or Analytics
2. Update quantities with +/- buttons
3. Remove items
4. Submit Contact form - notifications increment
5. Add/remove favorites

### Test useMemo
1. Go to Analytics page
2. Add multiple items to cart
3. Watch calculations update in real-time
4. Check that averages and totals are correct
5. Modify quantities and see instant updates

## 📚 Documentation Files

1. **EXPERIMENT_4_SUMMARY.md** - Detailed breakdown of all requirements
2. **QUICK_REFERENCE.md** - How-to guide for using features
3. **CODE_EXAMPLES.md** - Code snippets and implementation patterns
4. **README.md** - This file

## 🎨 Styling & Design

- Clean, modern design with consistent styling
- Responsive grid layouts
- Color-coded components (theme, cart, favorites)
- Smooth transitions and hover effects
- Mobile-friendly responsive design
- Uses inline styles for simplicity (easily convertible to CSS modules)

## 🔧 Technologies Used

- **React 19.2.0** - UI library
- **React Router 7.12.0** - Client-side routing
- **Vite 7.2.4** - Build tool and dev server
- **JavaScript ES6+** - Modern JavaScript
- **CSS3** - Styling

## 🚦 State Structure

```javascript
{
  theme: 'light' | 'dark',
  userProfile: {
    name: string,
    email: string,
    joinDate: string,
    avatar: string
  },
  cart: [{
    id: number,
    name: string,
    price: number,
    quantity: number,
    category: string
  }],
  favorites: [{
    id: number,
    name: string,
    price: number,
    category: string
  }],
  notifications: number
}
```

## 🎯 Experiment 4 Checklist

- ✅ **useContext**: Global state for theme, user profile, cart, favorites
- ✅ **useReducer**: 10+ actions for complex state management
- ✅ **useMemo**: 3+ memoized calculations for performance
- ✅ **New Page**: Analytics page with all features
- ✅ **Context Usage**: Used in 4+ components (Header, Home, Contact, Analytics)
- ✅ **Responsive Design**: Mobile and desktop support
- ✅ **React Router**: Full routing with multiple pages
- ✅ **Total Pages**: 8 pages (exceeds 3 requirement)
- ✅ **Clean Code**: Well-organized, properly structured
- ✅ **Error Handling**: No console errors

## 🔍 Browser DevTools Tips

### React DevTools
- Install React DevTools browser extension
- Go to Components tab
- See which components use context
- Check prop values in real-time

### Console Testing
```javascript
// Add in component to debug
const { state } = useAppContext()
console.log('Current state:', state)
```

## 📈 Next Steps & Extensions

Possible enhancements:
1. Add localStorage for cart/favorites persistence
2. Create a checkout page
3. Add more product categories
4. Implement filters and search
5. Add user authentication
6. Create more complex analytics
7. Add animations with Framer Motion
8. Implement dark mode with theme provider

## 🤝 Contributing

This is a learning project. Feel free to modify and experiment:
1. Add more reducer actions
2. Create additional memoized calculations
3. Add more pages
4. Enhance styling
5. Add local storage persistence

## 📝 Notes

- All state is global using Context API
- No prop drilling needed
- useReducer ensures predictable state updates
- useMemo optimizes expensive calculations
- Components are independent and reusable
- Easy to extend with new features

## ❓ FAQ

**Q: Why use useContext instead of Redux?**
A: useContext is simpler for small to medium apps and is built into React. Redux is better for very large apps.

**Q: When should I use useMemo?**
A: When calculations are expensive or happen frequently. Not needed for simple operations.

**Q: How do I add new state?**
A: Add to initialState, add reducer action, create action creator, use in component.

**Q: Can I use this in production?**
A: Yes! This is production-ready code with proper patterns and best practices.

## 🎓 Learning Resources

- [React Context API](https://react.dev/reference/react/useContext)
- [useReducer Hook](https://react.dev/reference/react/useReducer)
- [useMemo Hook](https://react.dev/reference/react/useMemo)
- [React Router](https://reactrouter.com/)

## 📞 Support

For questions or issues:
1. Check QUICK_REFERENCE.md for how-to guides
2. Look at CODE_EXAMPLES.md for implementation patterns
3. Review EXPERIMENT_4_SUMMARY.md for detailed documentation

---

## 🎉 Conclusion

This project successfully implements all Experiment 4 requirements with:
- Clean, readable code
- Best practices throughout
- Full working implementation
- Comprehensive documentation
- Production-ready patterns

**Status: ✅ COMPLETE**

**Happy Coding! 🚀**

---

*Last Updated: February 19, 2026*
*React Version: 19.2.0*
*Vite Version: 7.2.4*
