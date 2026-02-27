# MyApp - React SPA (Experiment 5)

A comprehensive Single Page Application built with React, demonstrating advanced state management patterns including Redux Toolkit, Context API, and performance optimization with useMemo.

## 🎯 Experiment 5 Features

This project extends Experiment 4 with the following enhancements:

### 1. **Redux Toolkit (State Management)** ✅
- **Store Configuration**: Using `configureStore` from Redux Toolkit
- **Slices Implemented**:
  - **Cart Slice** (`src/redux/cartSlice.js`): Manages shopping cart state
    - `addItem`: Add product to cart
    - `removeItem`: Remove product from cart
    - `updateQty`: Update product quantity
    - `clearCart`: Clear entire cart
  - **Favorites Slice** (`src/redux/favoritesSlice.js`): Manages favorites list
    - `addFavorite`: Add item to favorites
    - `removeFavorite`: Remove item from favorites
    - `clearFavorites`: Clear favorites list
- **Usage in Components**:
  - Header component uses `useSelector` to display cart/favorites badges
  - Analytics page demonstrates full Redux integration with cart management
  - New Cart page (Exp 5) showcases Redux state usage

### 2. **useContext (Global State)** ✅
- **Context Provider**: `AppContext` manages global app state
- **Managed State**:
  - `theme`: Light/Dark mode toggle (in Context)
  - `userProfile`: Mock user information (name, email, joinDate)
  - `notifications`: Notification counter
- **Usage in Components**:
  - Header displays current theme
  - Analytics page shows user profile and notifications
  - Cart page demonstrates Context usage alongside Redux

### 3. **useMemo (Performance Optimization)** ✅
Implemented in multiple components for derived computations:

- **Cart Page**:
  - `cartAnalytics`: Calculates total items, price, averagePrice
  - `savingsInfo`: Computes potential savings
  - `availableToAdd`: Filters products not in cart
  - `cartByCategory`: Groups items by category

- **Analytics Page**:
  - `cartAnalytics`: Redux-based cart calculations
  - `favoritesAnalytics`: Category-based favorites analysis
  - `userStats`: Combined Redux + Context state analytics

### 4. **New Experiment 5 Page: Cart** ✅
- **Route**: `/cart`
- **Features**:
  - Product catalog with add to cart functionality
  - Cart management (add, remove, update quantity)
  - Redis-based state persistence
  - useMemo optimizations for cart analytics
  - Favorites integration
  - Context API theme/user info display
  - Responsive grid layout

## 📦 Project Structure

```
my-spa/
├── src/
│   ├── redux/
│   │   ├── store.js           (Redux store configuration)
│   │   ├── cartSlice.js       (Cart state management - 4 actions)
│   │   └── favoritesSlice.js  (Favorites state management - 3 actions)
│   ├── context/
│   │   ├── AppContext.jsx     (Global Context - theme, user, notifications)
│   │   └── useAppContext.js   (Custom hook for Context)
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Backend.jsx
│   │   ├── Analytics.jsx      (Updated with Redux integration)
│   │   ├── Cart.jsx           (NEW - Exp 5 page)
│   │   └── react-class/
│   │       └── MuiVsBootstrap.jsx
│   ├── components/
│   │   ├── Header.jsx         (Updated with Redux selectors)
│   │   ├── Footer.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx                (Redux Provider wrapper)
│   ├── main.jsx
│   └── App.css
├── public/
├── screenshots/               (NEW - Exp 5 screenshots)
├── package.json              (Updated with Redux dependencies)
└── README.md                 (This file - Updated)
```

## 🚀 Tech Stack

### Core
- **React 19.2.0**: UI library
- **React DOM 19.2.0**: DOM rendering
- **React Router DOM 7.12.0**: Client-side routing
- **Vite 7.2.4**: Build tool and dev server

### State Management
- **Redux Toolkit 2.x**: Simplified Redux implementation
- **React-Redux**: Official Redux bindings for React

### UI Components
- **Material-UI (MUI) 7.3.7**: Component library
- **Material-UI Icons**: Icon library
- **Emotion**: CSS-in-JS styling

## 📥 Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd Reactclass/my-spa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🗺️ Routes & Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page |
| `/about` | About | About us information |
| `/contact` | Contact | Contact form |
| `/projects` | Projects | Project showcase |
| `/projects/:id` | ProjectDetails | Individual project details |
| `/backend` | Backend | Backend information |
| `/analytics` | Analytics | Statistics and data management (Redux) |
| `/cart` | Cart | **NEW** Shopping cart with Redux + useMemo |
| `/react-class` | MUI vs Bootstrap | Material-UI demonstration |

## ✨ Key Implementation Details

### Redux Setup (`src/redux/store.js`)
```javascript
const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer
  }
})
```

### Cart Slice Example
- 4 reducers: `addItem`, `removeItem`, `updateQty`, `clearCart`
- Handles quantity merging when adding existing items
- RTK Immer integration for immutable updates

### Favorites Slice Example
- 3 reducers: `addFavorite`, `removeFavorite`, `clearFavorites`
- Prevents duplicate entries automatically

### useMemo Example (Cart Page)
```javascript
const cartAnalytics = useMemo(() => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  return { totalItems, totalPrice: totalPrice.toFixed(2), ... }
}, [cart])
```

### Context + Redux Integration (Analytics Page)
```javascript
const cart = useSelector(state => state.cart)
const { state: contextState } = useAppContext()
// Both Redux and Context state in single component
```

## 🎨 Design & UI

- Clean, modern Material Design
- Responsive grid layouts
- Consistent color scheme (Cyan accents)
- Proper spacing and typography
- Badge system for cart/favorites counters
- Mobile-friendly navigation

## 📊 Performance Optimizations

1. **useMemo**: All derived calculations memoized
2. **Redux Selectors**: Direct state subscriptions
3. **Component Splitting**: Separate components for different sections
4. **Event Handlers**: useCallback for better performance
5. **Conditional Rendering**: Only render when necessary

## 🔧 Experiment 5 Checklist

- ✅ Redux Toolkit with configureStore
- ✅ Multiple slices with reducers (cart: 4, favorites: 3)
- ✅ useDispatch in components
- ✅ useSelector for state reading
- ✅ useContext for global theme/user state
- ✅ useMemo optimizations (4+ instances)
- ✅ New Cart page demonstrating all features
- ✅ Multiple components using Redux (Header, Analytics, Cart)
- ✅ React Router with 4+ pages including new Cart page
- ✅ Consistent design from Experiment 4
- ✅ Responsive layout
- ✅ README updated with Exp 5 info

## 📸 Screenshots

Screenshots demonstrating the Experiment 5 features are located in the `screenshots/` folder:
- Cart page with Redux state management
- Analytics page with Redux integration
- Header showing Context + Redux integration

## 📝 Development Notes

- ESLint configured for code quality
- Hot Module Replacement (HMR) during development
- Styled using inline CSS objects
- No external CSS frameworks required
- Material-UI for enhanced components

## 🚢 Deployment

This project is configured for Vercel deployment with the following format:
```
{uid}-{experiment-number}-{name}.vercel.app
Example: 24bda70021-5-navkaran-singh.vercel.app
```

### Steps:
1. Push to GitHub repository
2. Connect to Vercel
3. Deploy automatically on push to main

## 📚 Learning Outcomes

By completing this project, you've learned:
- Redux Toolkit fundamentals and best practices
- Redux slices and thunk patterns
- Context API vs Redux use cases
- Performance optimization with useMemo
- Multiple state management solutions in one app
- React Router advanced patterns
- Material-UI component integration

## 📄 Previous Experiments

- **Experiment 3**: React Router implementation
- **Experiment 4**: useContext and useReducer
- **Experiment 5**: Redux Toolkit, advanced useMemo, multi-state management

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Ensure all dependencies are installed: `npm install`
3. Clear cache and rebuild: `npm run build`
4. Check Redux DevTools browser extension for state inspection

---

**Version**: 1.0.0 (Experiment 5)  
**Last Updated**: December 2024  
**Framework**: React 19 + Redux Toolkit  
**Build Tool**: Vite
