# Experiment 4: Advanced React Hooks Implementation

## ✅ Project Requirements - All Completed

### 1. **useContext** ✅
- **File:** [src/context/AppContext.jsx](src/context/AppContext.jsx)
- **Description:** Global context provider managing app-wide state
- **State Stored:**
  - `theme`: Light/dark mode toggle
  - `userProfile`: Mock user data (name, email, joinDate)
  - `cart`: Shopping cart items with quantities
  - `favorites`: Bookmarked items
  - `notifications`: Notification counter

- **Usage in Components:**
  1. [src/components/Header.jsx](src/components/Header.jsx) - Displays cart & favorites badges, current theme
  2. [src/pages/Home.jsx](src/pages/Home.jsx) - Welcome message, featured product, user stats
  3. [src/pages/Contact.jsx](src/pages/Contact.jsx) - User profile display, notification increment on form submit
  4. [src/pages/Analytics.jsx](src/pages/Analytics.jsx) - Full state management demonstration

---

### 2. **useReducer** ✅
- **File:** [src/context/AppContext.jsx](src/context/AppContext.jsx) - `appReducer` function
- **Minimum 3 Actions Implemented:** ✅ (10+ actions)

| Action | Purpose | Used In |
|--------|---------|---------|
| `TOGGLE_THEME` | Switch between light/dark theme | Header, Home, Analytics |
| `ADD_TO_CART` | Add items to cart (prevents duplicates, updates qty) | Home, Analytics |
| `REMOVE_FROM_CART` | Remove item from cart | Analytics |
| `UPDATE_CART_QUANTITY` | Modify item quantity | Analytics |
| `CLEAR_CART` | Empty entire cart | Analytics |
| `ADD_TO_FAVORITES` | Bookmark items | Home, Analytics |
| `REMOVE_FROM_FAVORITES` | Remove from favorites | Analytics |
| `CLEAR_FAVORITES` | Clear all favorites | Analytics |
| `INCREMENT_NOTIFICATIONS` | Add notification | Contact |
| `CLEAR_NOTIFICATIONS` | Clear notifications | Analytics |
| `UPDATE_PROFILE` | Update user profile | Future extensibility |

---

### 3. **useMemo** ✅
- **File:** [src/pages/Analytics.jsx](src/pages/Analytics.jsx)
- **Three useMemo Implementations:**

#### 1. **cartAnalytics** - Cart Summary Calculations
```javascript
const cartAnalytics = useMemo(() => {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const averagePrice = state.cart.length > 0 ? (totalPrice / state.cart.length).toFixed(2) : 0
  const uniqueItems = state.cart.length
  return { totalItems, totalPrice, averagePrice, uniqueItems }
}, [state.cart])
```

#### 2. **favoritesAnalytics** - Favorites Statistics
```javascript
const favoritesAnalytics = useMemo(() => {
  const totalFavorites = state.favorites.length
  const favoritesByCategory = state.favorites.reduce((acc, fav) => {
    acc[fav.category] = (acc[fav.category] || 0) + 1
    return acc
  }, {})
  return { totalFavorites, favoritesByCategory }
}, [state.favorites])
```

#### 3. **userStats** - Combined User Statistics
```javascript
const userStats = useMemo(() => {
  const cartValue = parseFloat(cartAnalytics.totalPrice)
  const favoriteCount = state.favorites.length
  const notificationCount = state.notifications
  const daysSinceJoin = calculateDaysSinceJoin(state.userProfile.joinDate)
  return { cartValue, favoriteCount, notificationCount, daysSinceJoin }
}, [cartAnalytics, state.favorites, state.notifications, state.userProfile.joinDate])
```

**Benefits:**
- Prevents unnecessary recalculations on every render
- Expensive operations only run when dependencies change
- Optimizes derived data computation

---

### 4. **New Analytics Page** ✅
- **File:** [src/pages/Analytics.jsx](src/pages/Analytics.jsx)
- **Features:**
  - 📊 Real-time cart analytics with price calculations
  - ❤️ Favorites management and statistics
  - 👤 User profile display
  - ⚙️ Theme toggle
  - 📢 Notification counter
  - 🛒 Interactive cart item quantity updater
  - 📈 Analytics summary with stat boxes

**Demonstrates:**
- All 3 hooks working together (`useContext`, `useReducer`, `useMemo`)
- Complex state management
- Performance optimization
- Rich UI with calculated values

---

## 📁 Project Structure

```
src/
├── context/
│   ├── AppContext.jsx          # Context provider + reducer
│   └── useAppContext.js        # Custom hook for context
├── components/
│   ├── Header.jsx              # Shows cart/favorites/theme (uses context)
│   ├── Footer.jsx
│   └── NotFound.jsx
├── pages/
│   ├── Home.jsx                # Enhanced with context (theme, products)
│   ├── About.jsx
│   ├── Contact.jsx             # Uses context (profile, notifications)
│   ├── Projects.jsx
│   ├── ProjectDetails.jsx
│   ├── Backend.jsx
│   ├── Analytics.jsx            # ✨ NEW - Demonstrates all hooks
│   └── react-class/
│       └── MuiVsBootstrap.jsx
├── App.jsx                     # Wrapped with AppProvider
├── main.jsx
└── index.css
```

---

## 🎯 Page Summary

| Page | Route | Features |
|------|-------|----------|
| Home | `/` | Welcome, featured product, user stats, theme toggle |
| About | `/about` | About page |
| Contact | `/contact` | Form, user profile, notification increment |
| Projects | `/projects` | Projects list |
| Project Details | `/projects/:id` | Detailed view |
| Backend | `/backend` | Backend examples |
| **Analytics** | `/analytics` | **NEW** - Cart/Favorites management, analytics |
| React Class | `/react-class` | Material UI vs Bootstrap |
| 404 | `*` | Not found page |

**Total Pages:** 8 (including Analytics as new page) ✅

---

## 🚀 Running the Application

```bash
cd my-spa
npm install
npm run dev
# Open http://localhost:5173
```

---

## 💡 Key Implementation Details

### Context Provider Setup
- Wrapped entire app in `App.jsx` for global state access
- All components can access state via `useAppContext()` custom hook
- Action creators are memoized with `useCallback`

### Reducer Pattern
- Pure functions with switch cases
- Prevents duplicate items in cart/favorites
- Immutable state updates
- Type-safe action payloads

### Performance Optimization
- `useMemo` prevents expensive recalculations
- Only updates when dependencies change
- Derived data computed efficiently

### Component Integration
- **Header:** Shows real-time cart/favorites count
- **Home:** Displays user info and featured product
- **Contact:** Increments notifications on form submit
- **Analytics:** Complete dashboard with all features

---

## ✨ Testing Checklist

- ✅ Toggle theme - updates across all components
- ✅ Add to cart - updates quantity if duplicate, adds new item
- ✅ Remove from cart - removes item completely
- ✅ Update quantities - +/- buttons work
- ✅ Add to favorites - prevents duplicates
- ✅ Contact form - increments notifications
- ✅ Analytics calculations - use useMemo correctly
- ✅ Context available in 4+ components
- ✅ 10+ reducer actions implemented
- ✅ Responsive design maintained

---

## 📊 Experiment 4 Requirements Status

- ✅ **useContext**: Global context for theme, user profile, cart, favorites
- ✅ **useReducer**: 10+ actions for complex state management
- ✅ **useMemo**: 3+ memoized calculations for performance
- ✅ **New Page**: Analytics dashboard demonstrating all hooks
- ✅ **Context Usage**: Used in 4+ components (Header, Home, Contact, Analytics)
- ✅ **Responsive Design**: Maintained from Experiment 3
- ✅ **React Router**: All routes working correctly
- ✅ **Total Pages**: 8 pages (meets 3+ requirement)

**Status: COMPLETE** ✅
