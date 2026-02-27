# Experiment 4: Quick Reference Guide

## How to Use the New Features

### 1. Access the Analytics Page
Navigate to `http://localhost:5173/analytics` or click "Analytics" in the header navigation.

### 2. Test useContext Features

#### Theme Toggle
- Click "Toggle Theme" button on Analytics page or Home
- Theme updates across entire app
- Status displayed in header

#### User Profile
- View your mock profile on Analytics page
- Profile shows: Name, Email, Member Since, Notifications
- Data stored globally via context

### 3. Test useReducer Features

#### Cart Management
1. Go to Home page
2. Click "Add to Cart" on featured product or any product card
3. Go to Analytics page
4. View your cart items
5. Use +/- buttons to adjust quantities
6. Click "Remove" to delete item
7. Click "Clear Cart" to empty all items

**Actions Demonstrated:**
- `ADD_TO_CART` - Add new item or increase quantity
- `UPDATE_CART_QUANTITY` - Change item quantity
- `REMOVE_FROM_CART` - Delete single item
- `CLEAR_CART` - Empty entire cart

#### Favorites Management
1. Click "❤️ Add to Favorites" on any product
2. View in Analytics page → Favorites section
3. Remove individual items or view by category
4. Analytics automatically calculate count by category

**Actions Demonstrated:**
- `ADD_TO_FAVORITES` - Bookmark item
- `REMOVE_FROM_FAVORITES` - Unbookmark item
- `CLEAR_FAVORITES` - Clear all bookmarks

#### Notifications
1. Go to Contact page
2. Fill out the form and submit
3. Watch notification counter increase in header & Analytics
4. Notifications increment via reducer action

**Actions Demonstrated:**
- `INCREMENT_NOTIFICATIONS` - Add notification
- `CLEAR_NOTIFICATIONS` - Reset counter

### 4. Test useMemo Features

Go to Analytics page and observe:

#### Cart Analytics (useMemo)
- **Total Items**: Sum of all quantities
- **Unique Products**: Count of different products
- **Total Price**: Sum of (price × quantity)
- **Average Price**: Total ÷ Product Count
- *Recalculates only when cart changes*

#### Favorites Analytics (useMemo)
- **Total Favorites**: Count of bookmarked items
- **By Category**: Breakdown by category
- *Recalculates only when favorites change*

#### User Stats (useMemo)
- **Cart Value**: Total from cart analytics
- **Favorite Count**: Total from favorites analytics
- **Notifications**: Current count from notifications
- **Days as Member**: Calculated from join date
- *Recalculates when any source data changes*

### 5. How Context Works

#### Using Context in Your Components

```javascript
import { useAppContext } from '../context/useAppContext'

function MyComponent() {
  const {
    state,              // Current state
    toggleTheme,        // Action creators
    addToCart,
    addToFavorites,
    // ... other actions
  } = useAppContext()

  return (
    <div>
      <p>Current theme: {state.theme}</p>
      <p>Cart items: {state.cart.length}</p>
      <button onClick={() => addToCart(product)}>Add</button>
    </div>
  )
}
```

#### Available State
```javascript
{
  theme: 'light' | 'dark',           // Current theme
  userProfile: {
    name: string,
    email: string,
    joinDate: string,
    avatar: string
  },
  cart: Array<{
    id: number,
    name: string,
    price: number,
    quantity: number,
    category: string
  }>,
  favorites: Array<{
    id: number,
    name: string,
    price: number,
    category: string
  }>,
  notifications: number
}
```

#### Available Actions
```javascript
toggleTheme()
addToCart(item)
removeFromCart(itemId)
updateCartQuantity(itemId, newQuantity)
clearCart()
addToFavorites(item)
removeFromFavorites(itemId)
clearFavorites()
incrementNotifications()
clearNotifications()
updateProfile(profileData)
```

---

## File Structure for Reference

```
src/
├── context/
│   ├── AppContext.jsx          # Define context & reducer logic
│   └── useAppContext.js        # Custom hook to use context
│
├── pages/
│   ├── Home.jsx                # Use context (theme, cart)
│   ├── Contact.jsx             # Use context (profile, notifications)
│   ├── Analytics.jsx            # Full context + reducer + memo demo
│   └── ...other pages
│
├── components/
│   ├── Header.jsx              # Display context state (cart, favorites, theme)
│   └── ...other components
│
└── App.jsx                     # Wrap with <AppProvider>
```

---

## Real-World Application Examples

### 1. E-commerce Site
- ✅ Cart management (add, remove, update qty)
- ✅ Favorite items (wishlist)
- ✅ User profile
- ✅ Theme preference

### 2. Task Management App
- ✅ Add/remove/complete tasks (reducer actions)
- ✅ Filter tasks by status (useMemo)
- ✅ User preferences (context)
- ✅ Notification count (reducer)

### 3. Dashboard/Analytics
- ✅ Real-time calculations (useMemo)
- ✅ Theme toggle (context)
- ✅ Complex data management (reducer)
- ✅ User settings (context)

---

## Tips & Best Practices

### ✅ Do's
- Use `useContext` for state needed by multiple components
- Use `useReducer` for complex state logic with multiple actions
- Use `useMemo` for expensive calculations
- Wrap app with provider at top level
- Use custom hooks (`useAppContext`) for cleaner imports

### ❌ Don'ts
- Don't use context for state only used in one component
- Don't forget dependency arrays in useMemo
- Don't put provider deep in component tree
- Don't dispatch actions directly; use provided action creators
- Don't mutate state directly; always return new state

---

## Testing Scenarios

### Scenario 1: Complete Shopping Flow
1. Start at Home page
2. Add featured product to cart
3. Go to Analytics, add more products
4. Adjust quantities
5. Remove an item
6. Check total price calculation (useMemo)
7. Add items to favorites
8. Clear cart

### Scenario 2: User Engagement
1. Toggle theme multiple times
2. Submit Contact form (increments notifications)
3. Check header for updated counts
4. Navigate to different pages
5. Verify state persists

### Scenario 3: Analytics Accuracy
1. Add 3 items to cart with different quantities
2. Check "Total Items" = sum of quantities
3. Check "Average Price" = total ÷ count
4. Add items to favorites
5. Verify category breakdown is accurate

---

## Debugging Tips

### Check Context State
Open browser DevTools Console and type:
```javascript
// If you want to log state, add this in your component:
const { state } = useAppContext()
console.log(state)
```

### Verify Actions Work
1. Add item to cart
2. Check header badge updates
3. Go to Analytics
4. Verify item appears in cart list

### Check useMemo Performance
- Open React DevTools
- Go to Profiler
- See if calculations happen unnecessarily
- Verify they only update when dependencies change

---

## Next Steps

Try extending the app with:
1. Add a favorites page similar to Analytics
2. Create a checkout page
3. Add localStorage to persist cart/favorites
4. Add more reducer actions (apply coupon, etc.)
5. Create more complex memoized calculations

---

**Happy Coding! 🚀**
