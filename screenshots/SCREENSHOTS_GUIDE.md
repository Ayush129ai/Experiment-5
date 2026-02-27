# Experiment 5 Screenshots Guide

This document describes the screenshots that demonstrate the Experiment 5 features implemented in this React SPA.

## Screenshot 1: Cart Page (Main Exp 5 Feature)
**Path**: Navigate to `/cart` from the header menu

### Demonstrates:
1. **Redux Toolkit Integration**
   - Shopping cart items displayed with Redux state
   - Add to Cart button showing Redux dispatch in action
   - Remove item buttons showing Redux action handling
   - Quantity updater using Redux updateQty action
   - Clear Cart button for clearCart action

2. **useMemo Optimizations**
   - Cart Analytics section showing:
     - Total Items (calculated with useMemo)
     - Unique Products count (memoized)
     - Total Price (optimized with useMemo)
     - Average Price per Item (memoized calculation)
   - Savings Information section with:
     - Regular price vs current price
     - Savings percentage (memoized calculation)

3. **Context API Usage**
   - Global Context section at the top showing:
     - Current Theme (from AppContext)
     - User profile info (from AppContext)
     - This demonstrates useContext for global state

4. **Component Features**
   - Product catalog grid (available products)
   - Category-grouped cart items
   - Favorites integration
   - Responsive design with proper spacing

## Screenshot 2: Analytics Page (Redux Integration)
**Path**: Navigate to `/analytics` from the header menu

### Demonstrates:
1. **Redux State Management**
   - Cart Analytics using Redux state with useSelector
   - Favorites Analytics using Redux state
   - Products can be added to cart via Redux actions
   - Favorites can be managed via Redux actions

2. **Context API Usage**
   - Settings section with Theme toggle (useContext)
   - User Profile section showing data from Context
   - Notifications counter from Context state

3. **useMemo Usage**
   - User Stats calculation (combining Redux + Context)
   - Cart Analytics calculations
   - Favorites Analytics by category

4. **Multiple State Management**
   - Shows how Redux and Context work together
   - Some state in Redux (cart, favorites)
   - Some state in Context (theme, user, notifications)

## Screenshot 3: Header Component
**Path**: Visible on every page

### Demonstrates:
1. **Redux Integration in Header**
   - Cart badge showing item count from Redux state
   - Favorites badge showing favorites count from Redux state
   - These badges update in real-time as Redux state changes

2. **Context Integration in Header**
   - Theme display showing current theme from Context
   - These demonstrate useContext hook usage

3. **Navigation**
   - Links to all pages including new `/cart` page
   - Shows that React Router is working with all pages

## How to Verify Implementation

### 1. Check Redux Toolkit Setup
- Open Redux DevTools browser extension
- Navigate to any page and interact with cart/favorites
- See actions like `cart/addItem`, `cart/removeItem`, `favorites/addFavorite`
- Confirm state is managed in Redux store

### 2. Check useContext Integration
- Navigate to Analytics page
- Toggle theme button
- Observe that theme state is managed via Context
- Check Header to see theme reflected globally

### 3. Check useMemo Performance
- Open browser DevTools Performance tab
- Add items to cart on Cart page
- Observe that cartAnalytics object is only recalculated when cart changes
- Notice savingsInfo recalculates based on its dependencies

### 4. Check React Router
- Navigate through different routes
- Confirm all pages load correctly:
  - / (Home)
  - /about (About)
  - /contact (Contact)
  - /projects (Projects)
  - /projects/:id (ProjectDetails)
  - /backend (Backend)
  - /analytics (Analytics)
  - /cart (NEW - Cart Page)
  - /react-class (MUI vs Bootstrap)

## Testing Checklist

- [ ] Add item to cart on Cart page (Redux dispatch)
- [ ] Remove item from cart (Redux action)
- [ ] Update quantity (Redux updateQty action)
- [ ] Add to favorites (Redux dispatch)
- [ ] Remove from favorites (Redux action)
- [ ] Toggle theme in Analytics (Context action)
- [ ] Verify cart badge updates in Header (Redux selector)
- [ ] Verify favorites badge updates in Header (Redux selector)
- [ ] Check useMemo by monitoring cart analytics calculations
- [ ] Test responsive design on mobile screen size
- [ ] Verify all navigation links work (React Router)

## File Locations for Implementation

1. **Redux Store**: `src/redux/store.js`
   - configureStore setup with cart and favorites reducers

2. **Cart Slice**: `src/redux/cartSlice.js`
   - 4 actions: addItem, removeItem, updateQty, clearCart

3. **Favorites Slice**: `src/redux/favoritesSlice.js`
   - 3 actions: addFavorite, removeFavorite, clearFavorites

4. **AppContext**: `src/context/AppContext.jsx`
   - Theme, userProfile, notifications state

5. **Cart Page**: `src/pages/Cart.jsx`
   - New Exp 5 page with Redux, useMemo, and Context

6. **Analytics Page**: `src/pages/Analytics.jsx`
   - Updated with Redux integration

7. **Header Component**: `src/components/Header.jsx`
   - Updated with useSelector for Redux state

8. **App Component**: `src/App.jsx`
   - Redux Provider wrapper added

## Performance Notes

- useMemo is used in Cart page for:
  - cartAnalytics (depends on [cart])
  - savingsInfo (depends on [cart, cartAnalytics.totalPrice])
  - availableToAdd (depends on [cart])
  - cartByCategory (depends on [cart])

- useMemo is used in Analytics page for:
  - cartAnalytics (depends on [cart])
  - favoritesAnalytics (depends on [favorites])
  - userStats (depends on [cartAnalytics, favorites, notifications, joinDate])

## Summary

These screenshots and the implementation demonstrate:
✅ Redux Toolkit with multiple slices
✅ useContext for global state
✅ useMemo for performance optimization
✅ React Router pagination with 4+ pages including new Cart page
✅ Multiple components using Redux (Header, Analytics, Cart)
✅ Consistent UI/UX design
✅ Responsive layout

All Experiment 5 requirements are met!
