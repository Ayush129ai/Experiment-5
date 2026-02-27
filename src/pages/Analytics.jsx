import { useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addItem, removeItem, updateQty, clearCart } from '../redux/cartSlice'
import { addFavorite, removeFavorite } from '../redux/favoritesSlice'
import { useAppContext } from '../context/useAppContext'

function Analytics() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
  const favorites = useSelector(state => state.favorites)
  const { state: contextState, toggleTheme, incrementNotifications } = useAppContext()

  // Sample products data for cart demonstration
  const sampleProducts = [
    { id: 1, name: 'React Book', price: 29.99, category: 'Learning' },
    { id: 2, name: 'JS Course', price: 49.99, category: 'Learning' },
    { id: 3, name: 'Web Dev Bundle', price: 99.99, category: 'Bundle' },
    { id: 4, name: 'CSS Master', price: 39.99, category: 'Learning' }
  ]

  // useMemo: Calculate cart analytics (Redux state)
  const cartAnalytics = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const averagePrice = cart.length > 0 ? (totalPrice / cart.length).toFixed(2) : 0
    const uniqueItems = cart.length

    return {
      totalItems,
      totalPrice: totalPrice.toFixed(2),
      averagePrice,
      uniqueItems
    }
  }, [cart])

  // useMemo: Calculate favorites analytics (Redux state)
  const favoritesAnalytics = useMemo(() => {
    const totalFavorites = favorites.length
    const favoritesByCategory = favorites.reduce((acc, fav) => {
      acc[fav.category] = (acc[fav.category] || 0) + 1
      return acc
    }, {})

    return {
      totalFavorites,
      favoritesByCategory
    }
  }, [favorites])

  // useMemo: Calculate user stats (combining Redux and Context)
  const userStats = useMemo(() => {
    const cartValue = parseFloat(cartAnalytics.totalPrice)
    const favoriteCount = favorites.length
    const notificationCount = contextState.notifications
    const daysSinceJoin = calculateDaysSinceJoin(contextState.userProfile.joinDate)

    return {
      cartValue,
      favoriteCount,
      notificationCount,
      daysSinceJoin
    }
  }, [cartAnalytics, favorites, contextState.notifications, contextState.userProfile.joinDate])

  function calculateDaysSinceJoin(joinDate) {
    const join = new Date(joinDate)
    const today = new Date()
    const diff = Math.floor((today - join) / (1000 * 60 * 60 * 24))
    return diff
  }

  const handleAddProductToCart = (product) => {
    dispatch(addItem(product))
  }

  const handleAddProductToFavorites = (product) => {
    dispatch(addFavorite(product))
  }

  const handleRemoveFromFavorites = (id) => {
    dispatch(removeFavorite(id))
  }

  const handleRemoveFromCart = (id) => {
    dispatch(removeItem(id))
  }

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQty({ id, quantity: Math.max(1, quantity) }))
  }

  const handleClearCart = () => {
    if (window.confirm('Clear cart?')) {
      dispatch(clearCart())
    }
  }

  return (
    <div style={pageStyle}>
      <h1>📊 Analytics & Dashboard (Experiment 5 - Redux)</h1>
      <p style={subtitleStyle}>Manage your cart and favorites using Redux Toolkit</p>

      {/* Theme Toggle */}
      <div style={cardStyle}>
        <h2>⚙️ Settings (Context API)</h2>
        <div style={settingsContentStyle}>
          <span>Current Theme: <strong>{contextState.theme.toUpperCase()}</strong></span>
          <button onClick={toggleTheme} style={buttonStyle}>
            Toggle Theme
          </button>
        </div>
      </div>

      {/* User Profile Card */}
      <div style={cardStyle}>
        <h2>👤 User Profile (Context API)</h2>
        <div style={profileContentStyle}>
          <p><strong>Name:</strong> {contextState.userProfile.name}</p>
          <p><strong>Email:</strong> {contextState.userProfile.email}</p>
          <p><strong>Member Since:</strong> {contextState.userProfile.joinDate} ({userStats.daysSinceJoin} days)</p>
          <p><strong>Notifications:</strong> {contextState.notifications}</p>
          <button onClick={incrementNotifications} style={buttonStyle}>
            Increment Notifications
          </button>
        </div>
      </div>

      {/* Analytics Summary - useMemo */}
      <div style={cardStyle}>
        <h2>📈 Analytics Summary (useMemo)</h2>
        <div style={analyticsGridStyle}>
          <div style={statBoxStyle}>
            <div style={statValueStyle}>${userStats.cartValue}</div>
            <div style={statLabelStyle}>Total Cart Value</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statValueStyle}>{userStats.favoriteCount}</div>
            <div style={statLabelStyle}>Favorites</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statValueStyle}>{userStats.notificationCount}</div>
            <div style={statLabelStyle}>Notifications</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statValueStyle}>{userStats.daysSinceJoin}</div>
            <div style={statLabelStyle}>Days as Member</div>
          </div>
        </div>
      </div>

      {/* Cart Management - Redux */}
      <div style={cardStyle}>
        <h2>🛒 Cart Analytics (Redux Toolkit)</h2>
        <div style={analyticsItemStyle}>
          <p><strong>Total Items:</strong> {cartAnalytics.totalItems}</p>
          <p><strong>Unique Products:</strong> {cartAnalytics.uniqueItems}</p>
          <p><strong>Total Price:</strong> ${cartAnalytics.totalPrice}</p>
          <p><strong>Average Price per Product:</strong> ${cartAnalytics.averagePrice}</p>
        </div>

        <div style={cartContentStyle}>
          <h3>Current Cart Items:</h3>
          {cart.length === 0 ? (
            <p style={emptyMessageStyle}>Your cart is empty</p>
          ) : (
            <>
              <div style={cartItemsStyle}>
                {cart.map(item => (
                  <div key={item.id} style={cartItemStyle}>
                    <div>
                      <strong>{item.name}</strong>
                      <p style={priceStyle}>${item.price} × {item.quantity}</p>
                    </div>
                    <div style={cartActionsStyle}>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        style={smallButtonStyle}
                      >
                        −
                      </button>
                      <span style={quantityStyle}>{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        style={smallButtonStyle}
                      >
                        +
                      </button>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        style={deleteButtonStyle}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={handleClearCart} style={dangerButtonStyle}>
                Clear Cart
              </button>
            </>
          )}
        </div>

        <h3>Add Products to Cart:</h3>
        <div style={productsGridStyle}>
          {sampleProducts.map(product => (
            <div key={product.id} style={productCardStyle}>
              <h4>{product.name}</h4>
              <p style={categoryStyle}>{product.category}</p>
              <p style={priceStyle}>${product.price}</p>
              <button
                onClick={() => handleAddProductToCart(product)}
                style={buttonStyle}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Favorites Management - Redux */}
      <div style={cardStyle}>
        <h2>❤️ Favorites Analytics (Redux Toolkit)</h2>
        <div style={analyticsItemStyle}>
          <p><strong>Total Favorites:</strong> {favoritesAnalytics.totalFavorites}</p>
          {Object.keys(favoritesAnalytics.favoritesByCategory).length > 0 && (
            <div>
              <p><strong>By Category:</strong></p>
              <ul style={categoryListStyle}>
                {Object.entries(favoritesAnalytics.favoritesByCategory).map(([cat, count]) => (
                  <li key={cat}>{cat}: {count}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div style={favoritesContentStyle}>
          <h3>Current Favorites:</h3>
          {favorites.length === 0 ? (
            <p style={emptyMessageStyle}>No favorites yet</p>
          ) : (
            <div style={favoritesItemsStyle}>
              {favorites.map(fav => (
                <div key={fav.id} style={favoriteItemStyle}>
                  <div>
                    <strong>{fav.name}</strong>
                    <p style={categoryStyle}>{fav.category}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveFromFavorites(fav.id)}
                    style={deleteButtonStyle}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <h3>Add to Favorites:</h3>
        <div style={productsGridStyle}>
          {sampleProducts.map(product => (
            <div key={product.id} style={productCardStyle}>
              <h4>{product.name}</h4>
              <p style={categoryStyle}>{product.category}</p>
              <p style={priceStyle}>${product.price}</p>
              <button
                onClick={() => handleAddProductToFavorites(product)}
                style={buttonStyle}
              >
                ❤️ Add to Favorites
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Styles
const pageStyle = {
  padding: '2rem',
  maxWidth: '1200px',
  margin: '0 auto',
  fontFamily: 'system-ui, -apple-system, sans-serif'
}

const subtitleStyle = {
  fontSize: '1.1rem',
  color: '#666',
  marginBottom: '2rem'
}

const cardStyle = {
  backgroundColor: '#f5f5f5',
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '2rem',
  marginBottom: '2rem',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
}

const settingsContentStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'center',
  marginTop: '1rem'
}

const profileContentStyle = {
  marginTop: '1rem',
  lineHeight: '1.8'
}

const analyticsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1.5rem',
  marginTop: '1.5rem'
}

const statBoxStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '8px',
  border: '2px solid #61dafb',
  textAlign: 'center'
}

const statValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#282c34',
  marginBottom: '0.5rem'
}

const statLabelStyle = {
  fontSize: '0.9rem',
  color: '#666'
}

const analyticsItemStyle = {
  backgroundColor: 'white',
  padding: '1rem',
  borderRadius: '6px',
  marginTop: '1rem',
  lineHeight: '1.8'
}

const cartContentStyle = {
  marginTop: '1.5rem'
}

const cartItemsStyle = {
  marginBottom: '1rem'
}

const cartItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: 'white',
  padding: '1rem',
  borderRadius: '6px',
  marginBottom: '0.5rem',
  border: '1px solid #ddd'
}

const cartActionsStyle = {
  display: 'flex',
  gap: '0.5rem',
  alignItems: 'center'
}

const favoritesContentStyle = {
  marginTop: '1.5rem'
}

const favoritesItemsStyle = {
  marginBottom: '1rem'
}

const favoriteItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: 'white',
  padding: '1rem',
  borderRadius: '6px',
  marginBottom: '0.5rem',
  border: '1px solid #ddd'
}

const productsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
  marginTop: '1rem'
}

const productCardStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '8px',
  border: '1px solid #ddd',
  textAlign: 'center'
}

const priceStyle = {
  fontSize: '1.2rem',
  fontWeight: 'bold',
  color: '#27ae60',
  margin: '0.5rem 0'
}

const categoryStyle = {
  color: '#7f8c8d',
  fontSize: '0.9rem',
  margin: '0.5rem 0'
}

const emptyMessageStyle = {
  color: '#999',
  fontStyle: 'italic',
  padding: '2rem',
  textAlign: 'center'
}

const quantityStyle = {
  minWidth: '30px',
  textAlign: 'center',
  fontWeight: 'bold'
}

const categoryListStyle = {
  paddingLeft: '1.5rem',
  marginTop: '0.5rem'
}

const buttonStyle = {
  backgroundColor: '#61dafb',
  color: '#282c34',
  border: 'none',
  padding: '0.75rem 1.5rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem',
  transition: 'all 0.3s ease'
}

const smallButtonStyle = {
  backgroundColor: '#95d9f2',
  color: '#282c34',
  border: 'none',
  padding: '0.4rem 0.8rem',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '0.9rem'
}

const deleteButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '0.9rem'
}

const dangerButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '0.75rem 1.5rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem',
  marginTop: '1rem'
}

export default Analytics
