# Experiment 4: Visual Architecture & Flow Diagrams

## 📊 Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                    App.jsx                          │
│        Wrapped with <AppProvider>                   │
└────────────────────┬────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        │                         │
   ┌────▼─────┐            ┌─────▼──────┐
   │ Router   │            │ AppContext │
   │ (Routes) │            │ (Global    │
   │          │            │  State +   │
   │ ├─ Home  │            │  Reducer)  │
   │ ├─ About │            │            │
   │ ├─ Const │            │ State:     │
   │ ├─ Proj  │            │ ├─ theme   │
   │ └─Analytics           │ ├─ cart    │
   │          │            │ ├─ favs    │
   └──────────┘            │ └─ user    │
        │                  │            │
        │                  └─────┬──────┘
        │                        │
        │  ┌──────────────────────┘
        │  │
        │  │ (Available to all)
        │  │
   ┌────▼──┴──────────────────┐
   │  Components              │
   ├────────────────────────────┤
   │ Header                     │
   │ ├─ useAppContext()        │
   │ ├─ Shows: cart, favs, theme
   │                            │
   │ Home                       │
   │ ├─ useAppContext()        │
   │ ├─ Displays: user, theme  │
   │                            │
   │ Contact                    │
   │ ├─ useAppContext()        │
   │ ├─ Uses: incrementNotif   │
   │                            │
   │ Analytics (NEW)            │
   │ ├─ useAppContext()        │
   │ ├─ useReducer actions    │
   │ └─ useMemo calculations  │
   └────────────────────────────┘
```

## 🔄 Data Flow Diagram

```
┌────────────────────────────────────────────┐
│        User Interaction                    │
│  (Click button, submit form, etc)         │
└────────────────┬───────────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │  Component Method  │
        │  (onClick, etc)    │
        └────────┬───────────┘
                 │
                 ▼
    ┌─────────────────────────┐
    │  Call Action Creator    │
    │  addToCart(item)        │
    │  toggleTheme()          │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Dispatch Action        │
    │  {type, payload}        │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Reducer Function       │
    │  (appReducer)           │
    │  switch(action.type)    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  New State Created      │
    │  (Immutable Update)     │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  useMemo Dependencies   │
    │  Check Changed?         │
    │  ├─ cartAnalytics?      │
    │  ├─ favAnalytics?       │
    │  └─ userStats?          │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Recalculate (if needed)│
    │  ├─ Cart totals         │
    │  ├─ Favorites breakdown │
    │  └─ User stats          │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Re-render Components   │
    │  that use state         │
    │  (Header, Analytics)    │
    └────────┬────────────────┘
             │
             ▼
        ┌──────────────┐
        │  UI Updates  │
        │  User Sees   │
        │  Changes     │
        └──────────────┘
```

## 🎯 useReducer Action Flow

```
                    ADD_TO_CART
                        │
                        ▼
        ┌───────────────────────────┐
        │ Item already in cart?     │
        └───┬───────────────────┬───┘
            │YES                │NO
            ▼                   ▼
    ┌──────────────┐    ┌──────────────┐
    │ Update qty   │    │ Add new item │
    │ item.qty++   │    │ qty = 1      │
    └──────┬───────┘    └──────┬───────┘
           │                   │
           └────────┬──────────┘
                    │
                    ▼
        ┌───────────────────────────┐
        │ Return new state          │
        │ (cart: [..., item])       │
        └───┬───────────────────────┘
            │
            ▼
    ┌──────────────────┐
    │ Trigger useMemo  │
    │ recalculation    │
    │ (cartAnalytics)  │
    └────────┬─────────┘
             │
             ▼
    ┌──────────────────┐
    │ Update UI        │
    │ ├─ Total items   │
    │ ├─ Total price   │
    │ └─ Avg price     │
    └──────────────────┘
```

## 📦 Context Structure

```
AppContext
│
├─── State (useReducer)
│    ├─ theme: 'light' | 'dark'
│    ├─ userProfile
│    │  ├─ name: string
│    │  ├─ email: string
│    │  ├─ joinDate: string
│    │  └─ avatar: string
│    ├─ cart: Array
│    │  └─ {id, name, price, qty, category}
│    ├─ favorites: Array
│    │  └─ {id, name, price, category}
│    └─ notifications: number
│
└─── Action Creators (useCallback)
     ├─ toggleTheme()
     ├─ addToCart(item)
     ├─ removeFromCart(id)
     ├─ updateCartQuantity(id, qty)
     ├─ clearCart()
     ├─ addToFavorites(item)
     ├─ removeFromFavorites(id)
     ├─ clearFavorites()
     ├─ incrementNotifications()
     ├─ clearNotifications()
     └─ updateProfile(data)
```

## 🧮 useMemo Dependency Tree

```
                    State
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
    cart[]      favorites[]   notifications
        │            │              │
        │            │              │
    ┌───▼──┐    ┌────▼────┐    ┌───▼──┐
    │Memo1 │    │Memo2    │    │Memo3 │
    │cartAnalytics│favAnalytics│userStats
    │      │    │         │    │      │
    │├─Total    │├─Total  │    │├─Cart
    │├─Avg      │├─By Cat │    │├─Favs
    │└─Unique   │└─────── │    │└─Days
    └───┬──┘    └────┬────┘    └───┬──┘
        │            │            │
        └────────────┼────────────┘
                     │
                     ▼
            Component Re-render
           (if memo value changed)
```

## 🔗 Component Integration Map

```
┌──────────────────────────────────────┐
│             Header.jsx               │
│                                      │
│ useAppContext() → {state}            │
│ ├─ Shows: state.cart.length    ┌────┼─ Updates on
│ ├─ Shows: state.favorites.len ─┤    │  cart/favs
│ └─ Shows: state.theme          └────┼─ change
└──────────────┬───────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
    ▼                     ▼
┌─────────┐          ┌─────────────┐
│Home.jsx │          │Contact.jsx  │
│         │          │             │
│- theme  │          │- profile    │
│- user   │          │- notif incr │
│- cart   │          │- form       │
└────┬────┘          └──────┬──────┘
     │                      │
     │ addToCart()          │ incrementNotif()
     │                      │
     │                      │
     │  ┌────────────────────┘
     │  │
     ▼  ▼
┌─────────────────────────────┐
│   Analytics.jsx (NEW)        │
│                             │
│ useAppContext() → {state}   │
│ useReducer → actions        │
│ useMemo → calculations      │
│                             │
│ ├─ Cart Management          │
│ │  ├─ Add/Remove/Update    │
│ │  ├─ cartAnalytics        │
│ │  └─ Price calculation    │
│ │                           │
│ ├─ Favorites Management     │
│ │  ├─ Add/Remove           │
│ │  ├─ favAnalytics         │
│ │  └─ Category breakdown   │
│ │                           │
│ ├─ User Stats              │
│ │  ├─ userStats (memo)     │
│ │  ├─ Notifications        │
│ │  └─ Member days          │
│ │                           │
│ └─ Theme Toggle            │
│    └─ toggleTheme()        │
└─────────────────────────────┘
```

## 🎨 Theme Toggle Flow

```
User clicks "Toggle Theme"
           │
           ▼
toggleTheme() action creator called
           │
           ▼
dispatch({ type: 'TOGGLE_THEME' })
           │
           ▼
Reducer switches theme:
light → dark
dark → light
           │
           ▼
New state.theme value
           │
           ▼
┌─ Header re-renders
├─ Home re-renders
├─ Analytics re-renders
└─ Any component using state.theme
           │
           ▼
UI Updates:
├─ Header displays new theme
├─ Badge shows updated theme
└─ All using components update
```

## 📊 useMemo Calculation Flow

```
Component Renders
        │
        ▼
useMemo runs?
    │         │
    │ YES     NO
    │    Returns cached
    │    value from last
    │    render
    │
    ▼
Check dependencies:
├─ cartAnalytics:  [state.cart]
├─ favAnalytics:   [state.favorites]
└─ userStats:      [cartAnalytics, state.favorites, ...]
    │
    │ If any dependency changed:
    ▼
Run calculation function
    │
    ├─ Reduce cart items
    ├─ Sum quantities
    ├─ Calculate totals
    ├─ Group by category
    └─ ...other logic
    │
    ▼
Store computed value
    │
    ▼
Return value to component
    │
    ▼
Display in UI
```

## 🔄 Complete Feature Interaction

```
USER INTERACTION: Add Product to Cart

Step 1: User clicks "Add to Cart" button
        │
        ▼
Step 2: handleAddProductToCart(product) called
        │
        ▼
Step 3: addToCart(product) from context
        │
        ▼
Step 4: dispatch({
          type: 'ADD_TO_CART',
          payload: product
        })
        │
        ▼
Step 5: Reducer handles action
        ├─ Checks if item exists in cart
        ├─ If yes: increment qty
        ├─ If no: add new item with qty=1
        └─ Returns new state
        │
        ▼
Step 6: state.cart updated
        │
        ▼
Step 7: useMemo dependencies check
        ├─ cartAnalytics [state.cart] - CHANGED ✓
        ├─ userStats [..., cartAnalytics] - CHANGED ✓
        └─ Recalculate both
        │
        ▼
Step 8: New calculations:
        ├─ Total items: 5
        ├─ Total price: $249.99
        ├─ Average: $49.99
        └─ Unique items: 5
        │
        ▼
Step 9: Components re-render:
        ├─ Header: updates cart badge
        └─ Analytics: shows new totals
        │
        ▼
Step 10: User sees:
        ├─ Cart badge updates
        ├─ Cart list shows new item
        ├─ Totals recalculate
        └─ UI responds instantly
```

## 📈 Performance Optimization Visual

```
WITHOUT useMemo (Recalculates every render):
─────────────────────────────────────────

Render 1: state.theme changes
    │
    ├─ cartAnalytics: Recalculate ❌ (unnecessary)
    ├─ favAnalytics: Recalculate ❌ (unnecessary)
    └─ userStats: Recalculate ❌ (unnecessary)


WITH useMemo (Smart recalculation):
──────────────────────────────────

Render 1: state.theme changes
    │
    ├─ cartAnalytics: [state.cart] - No change, use cache ✓
    ├─ favAnalytics: [state.favorites] - No change, use cache ✓
    └─ userStats: [cartAnalytics...] - No change, use cache ✓
    
Render 2: User adds to cart (state.cart changes)
    │
    ├─ cartAnalytics: [state.cart] - CHANGED, Recalculate ✓
    ├─ favAnalytics: [state.favorites] - No change, use cache ✓
    └─ userStats: [cartAnalytics...] - CHANGED, Recalculate ✓
```

## 🎯 Testing Flow

```
Test Feature: Add Item to Cart

1. Start at Home
   └─ Cart badge shows: 0

2. Click "Add to Cart"
   ├─ Action dispatched
   ├─ Reducer processes
   ├─ State updated
   └─ useMemo recalculates

3. Check Header
   ├─ Badge shows: 1 ✓
   └─ state.cart.length === 1 ✓

4. Go to Analytics
   ├─ Item shows in cart list ✓
   ├─ Total items: 1 ✓
   ├─ Total price: $79.99 ✓
   └─ Avg price: $79.99 ✓

5. Click +1 button
   ├─ updateCartQuantity action
   ├─ qty changes to 2
   ├─ Totals recalculate
   └─ UI updates ✓

6. Add different product
   ├─ addToCart with new item
   ├─ Now 2 items in cart
   ├─ Unique items: 2 ✓
   └─ Total price: $159.98 ✓

✓ TEST PASSED
```

---

**This visual guide helps understand the architecture and data flow!**
