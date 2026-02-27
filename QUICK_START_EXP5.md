# 🎉 Experiment 5 Quick Start Guide

## What Was Implemented

Your React project has been successfully upgraded with Experiment 5 features! Here's what's new:

### ✅ 1. Redux Toolkit (State Management)
**Location**: `src/redux/`

- **Store**: `store.js` - Configured with Redux Toolkit's `configureStore`
- **Cart Slice**: `cartSlice.js` with 4 actions:
  - `addItem` - Add/merge items to cart
  - `removeItem` - Remove item from cart
  - `updateQty` - Change item quantity
  - `clearCart` - Empty the cart
- **Favorites Slice**: `favoritesSlice.js` with 3 actions:
  - `addFavorite` - Add to favorites (no duplicates)
  - `removeFavorite` - Remove from favorites
  - `clearFavorites` - Clear all favorites

### ✅ 2. useContext (Global State)
**Location**: `src/context/AppContext.jsx`

Manages app-wide state:
- `theme` - Light/Dark mode
- `userProfile` - User info (name, email, etc.)
- `notifications` - Notification counter

### ✅ 3. useMemo (Performance)
**Implemented in**:
- **Cart Page** (4 optimizations)
- **Analytics Page** (3 optimizations)

### ✅ 4. New Cart Page
**Location**: `src/pages/Cart.jsx` | **Route**: `/cart`

Features:
- Product catalog
- Add to cart functionality
- Cart management (add, remove, update)
- Favorites integration
- Analytics with useMemo
- Shows Context + Redux working together

### ✅ 5. Updated Components
- **Header.jsx** - Now uses Redux for cart/favorites badges
- **Analytics.jsx** - Migrated to Redux for cart/favorites
- **App.jsx** - Wrapped with Redux Provider

### ✅ 6. Updated Documentation
- **README.md** - Full Exp 5 documentation
- **EXPERIMENT_5_COMPLETE.md** - Implementation details
- **screenshots/SCREENSHOTS_GUIDE.md** - Feature descriptions

---

## 🗺️ Your Routes

```
/                    Home
/about              About
/contact            Contact
/projects           Projects
/projects/:id       Project Details
/backend            Backend
/analytics          Analytics (Redux + useMemo)
/cart               Cart (NEW - Exp 5)  ⭐
/react-class        MUI vs Bootstrap
```

---

## 🏃 How to Use

### 1. Run the dev server:
```bash
cd my-spa
npm install      # if needed
npm run dev
```

### 2. Open in browser:
```
http://localhost:5173
```

### 3. Test the features:
- **Test Redux**: Go to `/cart`, add items to cart
- **Test Context**: Go to `/analytics`, toggle theme
- **Test useMemo**: Add items and watch analytics update
- **Test Routes**: Click navbar links
- **Test Selectors**: Watch Header badges update

---

## 📁 Key Files to Review

### Redux Setup
```
src/redux/
├── store.js              ← Redux store configuration
├── cartSlice.js          ← Cart state + 4 actions
└── favoritesSlice.js     ← Favorites state + 3 actions
```

### Context Setup
```
src/context/
├── AppContext.jsx        ← Global theme, user, notifications
└── useAppContext.js      ← Custom hook to use context
```

### Components Using Redux/Context
```
src/components/Header.jsx        ← Uses Redux selectors
src/pages/Cart.jsx               ← NEW - Uses Redux + Context + useMemo
src/pages/Analytics.jsx          ← Updated with Redux
src/App.jsx                      ← Redux Provider wrapper
```

---

## 🎯 Redux Usage Examples

### Dispatching Actions (in components)
```jsx
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/cartSlice'

function MyComponent() {
  const dispatch = useDispatch()
  
  const handleAdd = (product) => {
    dispatch(addItem(product))
  }
}
```

### Reading State (in components)
```jsx
import { useSelector } from 'react-redux'

function MyComponent() {
  const cart = useSelector(state => state.cart)
  const favorites = useSelector(state => state.favorites)
}
```

### Using Context (in components)
```jsx
import { useAppContext } from '../context/useAppContext'

function MyComponent() {
  const { state: contextState, toggleTheme } = useAppContext()
  // contextState.theme, contextState.userProfile, etc.
}
```

### Using useMemo (in components)
```jsx
import { useMemo } from 'react'

function MyComponent() {
  const cart = useSelector(state => state.cart)
  
  const analytics = useMemo(() => {
    // Expensive calculations only when cart changes
    return {
      total: cart.reduce((sum, item) => sum + item.price, 0)
    }
  }, [cart])
}
```

---

## 🧪 Testing Checklist

- [ ] Start dev server (`npm run dev`)
- [ ] Navigate to `/cart` page
- [ ] Add item to cart from product catalog
- [ ] Check cart badge in header updates
- [ ] Update item quantity
- [ ] Remove item from cart
- [ ] Add to favorites
- [ ] Go to `/analytics` page
- [ ] Toggle theme button
- [ ] Verify theme changes globally
- [ ] Check Redux DevTools for state flow
- [ ] Test all navigation links
- [ ] View cart analytics calculations

---

## 📦 Dependencies Added

```json
{
  "@reduxjs/toolkit": "^2.x.x",
  "react-redux": "^8.x.x"
}
```

Install with: `npm install @reduxjs/toolkit react-redux`

---

## 🚀 Ready for Deployment

### Before submitting:

1. **Clear node_modules**
   ```bash
   # Remove from git but keep locally
   echo "node_modules/" >> .gitignore
   ```

2. **Build for production**
   ```bash
   npm run build
   ```

3. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Experiment 5: Redux Toolkit, useContext, useMemo"
   git push origin main
   ```

4. **Deploy to Vercel**
   - Connect GitHub repo to Vercel
   - Set root directory: `my-spa`
   - Build command: `npm run build`
   - Build output: `dist`

---

## 📊 Stats Summary

| Metric | Value |
|--------|-------|
| Redux Slices | 2 |
| Total Redux Actions | 7 |
| useMemo Implementations | 7 |
| Pages | 9 |
| Context Global State Items | 3 |
| New Components | 0 (but 1 new page) |
| Updated Components | 3 (Header, Analytics, App) |
| Dependencies Added | 2 packages |

---

## 🐛 Troubleshooting

### "Module not found" error
```bash
npm install
npm run dev
```

### Redux state not updating in Header
Make sure `App.jsx` has `<Provider store={store}>` wrapper

### useContext not working
Check that `AppProvider` wraps your Router in `App.jsx`

### useMemo not optimizing
Verify dependency array is correct: `useMemo(() => {...}, [dependencies])`

---

## 📚 Next Steps

1. **Test thoroughly** - Add items, toggle theme, navigate pages
2. **Take screenshots** - For cart page, analytics page, and header
3. **Update README** - Document what you've done (already done!)
4. **Deploy** - Push to GitHub and deploy to Vercel
5. **Submit** - Include deployment link in submission

---

## 💡 Pro Tips

1. **Use Redux DevTools**: Install browser extension to inspect Redux state
2. **Check console**: Look for warnings about dependencies
3. **Test performance**: Monitor useMemo calculations in React DevTools
4. **Responsive design**: Test on mobile view (F12 in browser)
5. **Read the code comments**: Check implementation files for inline docs

---

## 📞 Questions?

Refer to:
- `README.md` - Full documentation
- `EXPERIMENT_5_COMPLETE.md` - Implementation details
- `screenshots/SCREENSHOTS_GUIDE.md` - Feature descriptions
- Source files have inline comments explaining the code

---

**Experiment 5 Successfully Completed!** 🎉

Your project now demonstrates:
✅ Redux Toolkit with multiple slices  
✅ Context API for global state  
✅ Performance optimization with useMemo  
✅ React Router with 9 pages  
✅ Modern React patterns  
✅ Professional code structure  

**Ready to deploy!** 🚀
