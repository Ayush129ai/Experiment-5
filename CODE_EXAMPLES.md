# Experiment 4: Code Examples

## Example 1: Using Context in a Component

### Simple Example - Header.jsx

```javascript
import { useAppContext } from '../context/useAppContext'

function Header() {
  const { state } = useAppContext()

  // Access cart from context
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)
  const favoriteCount = state.favorites.length

  return (
    <header>
      <h1>MyApp</h1>
      <nav>
        <a href="/">Home</a>
        <a href="/analytics">
          Cart ({cartCount}) ❤️ ({favoriteCount})
        </a>
      </nav>
    </header>
  )
}
```

---

## Example 2: Using useReducer Actions

### Adding Items to Cart - Home.jsx

```javascript
function Home() {
  const { addToCart, addToFavorites } = useAppContext()

  const product = {
    id: 1,
    name: 'React Course',
    price: 79.99,
    category: 'Learning'
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <p>${product.price}</p>
      
      {/* Dispatch ADD_TO_CART action */}
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      {/* Dispatch ADD_TO_FAVORITES action */}
      <button onClick={() => addToFavorites(product)}>
        Add to Favorites
      </button>
    </div>
  )
}
```

---

## Example 3: Complex Reducer Logic - Cart Management

### In AppContext.jsx

```javascript
export const appReducer = (state, action) => {
  switch (action.type) {
    // ADD_TO_CART: Check if exists, increment qty or add new
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(
        item => item.id === action.payload.id
      )
      if (existingItem) {
        // Item exists: update quantity
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      // Item doesn't exist: add new
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      }

    // UPDATE_CART_QUANTITY: Change quantity directly
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        )
      }

    // REMOVE_FROM_CART: Delete item completely
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      }

    // CLEAR_CART: Empty entire cart
    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      }

    default:
      return state
  }
}
```

---

## Example 4: Using useMemo for Calculations

### Analytics Page - Multiple useMemo Examples

```javascript
import { useMemo } from 'react'
import { useAppContext } from '../context/useAppContext'

function Analytics() {
  const { state } = useAppContext()

  // MEMO 1: Calculate cart statistics
  const cartAnalytics = useMemo(() => {
    console.log('Recalculating cart analytics...')
    
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = state.cart.reduce(
      (sum, item) => sum + (item.price * item.quantity), 
      0
    )
    const averagePrice = state.cart.length > 0 
      ? (totalPrice / state.cart.length).toFixed(2) 
      : 0

    return {
      totalItems,
      totalPrice: totalPrice.toFixed(2),
      averagePrice,
      uniqueItems: state.cart.length
    }
  }, [state.cart]) // Only recalculate when cart changes


  // MEMO 2: Calculate favorites by category
  const favoritesAnalytics = useMemo(() => {
    console.log('Recalculating favorites analytics...')
    
    const favoritesByCategory = state.favorites.reduce((acc, fav) => {
      acc[fav.category] = (acc[fav.category] || 0) + 1
      return acc
    }, {})

    return {
      totalFavorites: state.favorites.length,
      favoritesByCategory
    }
  }, [state.favorites]) // Only recalculate when favorites change


  // MEMO 3: Combined user statistics
  const userStats = useMemo(() => {
    console.log('Recalculating user stats...')
    
    return {
      cartValue: parseFloat(cartAnalytics.totalPrice),
      favoriteCount: state.favorites.length,
      notificationCount: state.notifications,
      memberDays: calculateDays(state.userProfile.joinDate)
    }
  }, [cartAnalytics, state.favorites.length, state.notifications])


  return (
    <div>
      <h2>Cart Total: ${cartAnalytics.totalPrice}</h2>
      <p>Average Price: ${cartAnalytics.averagePrice}</p>
      
      <h3>Favorites by Category:</h3>
      <ul>
        {Object.entries(favoritesAnalytics.favoritesByCategory).map(
          ([category, count]) => (
            <li key={category}>{category}: {count}</li>
          )
        )}
      </ul>

      <h4>Your Stats</h4>
      <p>Cart Value: ${userStats.cartValue}</p>
      <p>Favorites: {userStats.favoriteCount}</p>
      <p>Notifications: {userStats.notificationCount}</p>
    </div>
  )
}
```

---

## Example 5: Contact Page Using Notifications

### Contact.jsx - useReducer with Form

```javascript
import { useState } from 'react'
import { useAppContext } from '../context/useAppContext'

function Contact() {
  const { state, incrementNotifications } = useAppContext()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (formData.name && formData.email && formData.message) {
      // Dispatch INCREMENT_NOTIFICATIONS action
      incrementNotifications()
      
      console.log('Form submitted:', formData)
      console.log('New notification count:', state.notifications + 1)
      
      // Reset form
      setFormData({ name: '', email: '', message: '' })
    }
  }

  return (
    <div>
      <h2>Contact Us</h2>
      <p>Your notifications: {state.notifications}</p>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({
            ...formData,
            name: e.target.value
          })}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({
            ...formData,
            email: e.target.value
          })}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={(e) => setFormData({
            ...formData,
            message: e.target.value
          })}
        />
        <button type="submit">Send Message</button>
      </form>
    </div>
  )
}
```

---

## Example 6: Theme Toggle Implementation

### Toggle Theme Across App

```javascript
function Header() {
  const { state, toggleTheme } = useAppContext()

  const headerStyles = {
    backgroundColor: state.theme === 'light' ? '#white' : '#333',
    color: state.theme === 'light' ? '#000' : '#fff'
  }

  return (
    <header style={headerStyles}>
      <h1>MyApp</h1>
      <p>Current theme: {state.theme.toUpperCase()}</p>
      
      {/* Dispatch TOGGLE_THEME action */}
      <button onClick={toggleTheme}>
        Toggle to {state.theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </header>
  )
}
```

---

## Example 7: Favorites Management

### Add and Remove from Favorites

```javascript
function Analytics() {
  const {
    state,
    addToFavorites,
    removeFromFavorites,
    clearFavorites
  } = useAppContext()

  const products = [
    { id: 1, name: 'React Book', category: 'Learning', price: 29.99 },
    { id: 2, name: 'JS Course', category: 'Learning', price: 49.99 }
  ]

  const isFavorited = (productId) => {
    return state.favorites.some(fav => fav.id === productId)
  }

  return (
    <div>
      <h2>Favorites ({state.favorites.length})</h2>

      {/* Current favorites */}
      <div>
        <h3>Your Favorites:</h3>
        {state.favorites.map(fav => (
          <div key={fav.id}>
            <p>{fav.name}</p>
            <button onClick={() => removeFromFavorites(fav.id)}>
              Remove
            </button>
          </div>
        ))}
        {state.favorites.length > 0 && (
          <button onClick={clearFavorites}>Clear All</button>
        )}
      </div>

      {/* Add to favorites */}
      <div>
        <h3>Available Products:</h3>
        {products.map(product => (
          <div key={product.id}>
            <h4>{product.name}</h4>
            <button
              onClick={() => addToFavorites(product)}
              disabled={isFavorited(product.id)}
            >
              {isFavorited(product.id) ? '❤️ Favorited' : '🤍 Add to Favorites'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
```

---

## Example 8: Complete Integration Pattern

### Full Pattern Example

```javascript
import { useAppContext } from '../context/useAppContext'
import { useMemo } from 'react'

function CompleteExample() {
  // Get context
  const {
    state,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleTheme
  } = useAppContext()

  // Memoize expensive calculation
  const cartSummary = useMemo(() => {
    return {
      itemCount: state.cart.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: state.cart.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
      ).toFixed(2)
    }
  }, [state.cart])

  return (
    <div>
      <h1>Shopping</h1>
      
      {/* Display theme */}
      <p>Theme: {state.theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>

      {/* Display cart summary (uses memo) */}
      <div>
        <h2>Cart Summary</h2>
        <p>Items: {cartSummary.itemCount}</p>
        <p>Total: ${cartSummary.totalPrice}</p>
      </div>

      {/* Display cart items (uses reducer actions) */}
      <div>
        <h3>Cart Items:</h3>
        {state.cart.map(item => (
          <div key={item.id}>
            <p>{item.name} - ${item.price}</p>
            <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>+</button>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>

      {/* Add item to cart */}
      <button onClick={() => addToCart({
        id: 1,
        name: 'Sample Product',
        price: 19.99,
        category: 'Products'
      })}>
        Add Sample Product
      </button>
    </div>
  )
}
```

---

## Performance Comparison

### Without useMemo (Recalculates every render)
```javascript
const cartTotal = state.cart.reduce(
  (sum, item) => sum + (item.price * item.quantity),
  0
).toFixed(2)

// Called on EVERY render, even if cart hasn't changed!
```

### With useMemo (Only recalculates when cart changes)
```javascript
const cartTotal = useMemo(() => {
  return state.cart.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
  ).toFixed(2)
}, [state.cart]) // Only recalculate when state.cart changes

// If other state changes, cartTotal is reused from cache
```

---

## Common Mistakes to Avoid

### ❌ Wrong: Forgetting dependency array
```javascript
const total = useMemo(() => {
  return calculateTotal(state.cart)
}) // Missing dependency array!
```

### ✅ Right: Include all dependencies
```javascript
const total = useMemo(() => {
  return calculateTotal(state.cart)
}, [state.cart]) // Includes dependency
```

### ❌ Wrong: Mutating state
```javascript
case 'ADD_ITEM':
  state.cart.push(action.payload) // WRONG!
  return state
```

### ✅ Right: Creating new state
```javascript
case 'ADD_ITEM':
  return {
    ...state,
    cart: [...state.cart, action.payload] // CORRECT!
  }
```

---

**Happy Learning! 🎓**
