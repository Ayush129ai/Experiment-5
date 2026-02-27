import { useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem, updateQty, clearCart, addItem } from '../redux/cartSlice'
import { addFavorite, removeFavorite } from '../redux/favoritesSlice'
import { useAppContext } from '../context/useAppContext'

function Cart() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
  const favorites = useSelector(state => state.favorites)
  const { state: contextState } = useAppContext()

  // Sample products to add to cart
  const availableProducts = [
    { id: 1, name: 'React Book', price: 29.99, category: 'Learning', description: 'Learn React from basics' },
    { id: 2, name: 'JS Course', price: 49.99, category: 'Learning', description: 'JavaScript comprehensive course' },
    { id: 3, name: 'Web Dev Bundle', price: 99.99, category: 'Bundle', description: 'Complete web development package' },
    { id: 4, name: 'CSS Master', price: 39.99, category: 'Learning', description: 'Master CSS and styling' },
    { id: 5, name: 'Node.js Guide', price: 34.99, category: 'Learning', description: 'Server-side JavaScript' },
    { id: 6, name: 'TypeScript Pro', price: 44.99, category: 'Learning', description: 'Advanced TypeScript skills' }
  ]

  // useMemo: Calculate cart totals and analytics
  const cartAnalytics = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const uniqueItems = cart.length
    const averagePrice = uniqueItems > 0 ? (totalPrice / uniqueItems).toFixed(2) : 0

    return {
      totalItems,
      totalPrice: totalPrice.toFixed(2),
      uniqueItems,
      averagePrice
    }
  }, [cart])

  // useMemo: Calculate savings information
  const savingsInfo = useMemo(() => {
    const regularPrice = cart.reduce((sum, item) => sum + (item.price * 1.15 * item.quantity), 0)
    const currentPrice = parseFloat(cartAnalytics.totalPrice)
    const savings = (regularPrice - currentPrice).toFixed(2)

    return {
      regularPrice: regularPrice.toFixed(2),
      savings,
      savingsPercent: cart.length > 0 ? ((savings / regularPrice) * 100).toFixed(1) : 0
    }
  }, [cart, cartAnalytics.totalPrice])

  // useMemo: Get products not in cart
  const availableToAdd = useMemo(() => {
    return availableProducts.filter(p => !cart.some(c => c.id === p.id))
  }, [cart])

  // useMemo: Categorize cart items
  const cartByCategory = useMemo(() => {
    return cart.reduce((acc, item) => {
      const category = item.category || 'Uncategorized'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(item)
      return acc
    }, {})
  }, [cart])

  const handleAddToCart = (product) => {
    dispatch(addItem(product))
  }

  const handleRemoveFromCart = (id) => {
    dispatch(removeItem(id))
  }

  const handleUpdateQty = (id, quantity) => {
    dispatch(updateQty({ id, quantity: parseInt(quantity) }))
  }

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart())
    }
  }

  const handleAddToFavorite = (product) => {
    dispatch(addFavorite(product))
  }

  const handleRemoveFromFavorite = (id) => {
    dispatch(removeFavorite(id))
  }

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>🛒 Shopping Cart - Experiment 5</h1>
      <p style={descriptionStyle}>
        This page demonstrates Redux Toolkit, useContext, and useMemo optimizations
      </p>

      {/* Context Theme Display */}
      <div style={contextDisplayStyle}>
        <h3>📱 Global Context (useContext)</h3>
        <p>Current Theme: <strong>{contextState.theme.toUpperCase()}</strong></p>
        <p>User: <strong>{contextState.userProfile.name}</strong> ({contextState.userProfile.email})</p>
      </div>

      {/* Redux Analytics Section */}
      <div style={analyticsContainerStyle}>
        <h2 style={sectionTitleStyle}>📊 Cart Analytics (Redux + useMemo)</h2>
        <div style={analyticsGridStyle}>
          <div style={analyticCardStyle}>
            <div style={analyticLabelStyle}>Total Items</div>
            <div style={analyticValueStyle}>{cartAnalytics.totalItems}</div>
          </div>
          <div style={analyticCardStyle}>
            <div style={analyticLabelStyle}>Unique Products</div>
            <div style={analyticValueStyle}>{cartAnalytics.uniqueItems}</div>
          </div>
          <div style={analyticCardStyle}>
            <div style={analyticLabelStyle}>Total Price</div>
            <div style={analyticValueStyle}>${cartAnalytics.totalPrice}</div>
          </div>
          <div style={analyticCardStyle}>
            <div style={analyticLabelStyle}>Avg Price/Item</div>
            <div style={analyticValueStyle}>${cartAnalytics.averagePrice}</div>
          </div>
        </div>

        {/* Savings Information */}
        <div style={savingsContainerStyle}>
          <h3>💰 Savings Information</h3>
          <p>Regular Price: ${savingsInfo.regularPrice}</p>
          <p>Current Price: ${cartAnalytics.totalPrice}</p>
          <p style={savingsHighlightStyle}>
            You Save: ${savingsInfo.savings} ({savingsInfo.savingsPercent}%)
          </p>
        </div>
      </div>

      {/* Cart Items */}
      <div style={cartContainerStyle}>
        <h2 style={sectionTitleStyle}>📦 Items in Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <div style={emptyCartStyle}>
            <p>Your cart is empty. Add some items!</p>
          </div>
        ) : (
          <>
            {/* Group by Category */}
            {Object.entries(cartByCategory).map(([category, items]) => (
              <div key={category} style={categoryGroupStyle}>
                <h3 style={categoryTitleStyle}>{category}</h3>
                <div style={itemsListStyle}>
                  {items.map(item => (
                    <div key={item.id} style={cartItemStyle}>
                      <div style={itemInfoStyle}>
                        <h4 style={itemNameStyle}>{item.name}</h4>
                        <p style={itemPriceStyle}>Price: ${item.price.toFixed(2)}</p>
                      </div>
                      <div style={itemControlsStyle}>
                        <div style={quantityControlStyle}>
                          <label htmlFor={`qty-${item.id}`} style={quantityLabelStyle}>
                            Qty:
                          </label>
                          <input
                            id={`qty-${item.id}`}
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleUpdateQty(item.id, e.target.value)}
                            style={quantityInputStyle}
                          />
                        </div>
                        <div style={subtotalStyle}>
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          onClick={() => handleAddToFavorite(item)}
                          style={favoriteButtonStyle}
                          title="Add to favorites"
                        >
                          ❤️
                        </button>
                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          style={removeButtonStyle}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={handleClearCart}
              style={clearButtonStyle}
            >
              Clear Cart
            </button>
          </>
        )}
      </div>

      {/* Available Products */}
      <div style={productsContainerStyle}>
        <h2 style={sectionTitleStyle}>🛍️ Available Products ({availableToAdd.length})</h2>
        <div style={productsGridStyle}>
          {availableToAdd.map(product => (
            <div key={product.id} style={productCardStyle}>
              <h4 style={productNameStyle}>{product.name}</h4>
              <p style={productCategoryStyle}>{product.category}</p>
              <p style={productDescriptionStyle}>{product.description}</p>
              <p style={productPriceStyle}>${product.price.toFixed(2)}</p>
              <button
                onClick={() => handleAddToCart(product)}
                style={addButtonStyle}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Favorites Section */}
      <div style={favoritesContainerStyle}>
        <h2 style={sectionTitleStyle}>❤️ Favorites ({favorites.length})</h2>
        {favorites.length === 0 ? (
          <p>No favorites yet. Add items from your cart!</p>
        ) : (
          <div style={favoritesList}>
            {favorites.map(fav => (
              <div key={fav.id} style={favoriteItemStyle}>
                <span>{fav.name} - ${fav.price.toFixed(2)}</span>
                <button
                  onClick={() => handleRemoveFromFavorite(fav.id)}
                  style={removeFavButtonStyle}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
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

const titleStyle = {
  fontSize: '2.5rem',
  marginBottom: '0.5rem',
  color: '#282c34'
}

const descriptionStyle = {
  fontSize: '1rem',
  color: '#666',
  marginBottom: '2rem'
}

const sectionTitleStyle = {
  fontSize: '1.5rem',
  marginTop: '2rem',
  marginBottom: '1rem',
  color: '#333',
  borderBottom: '2px solid #61dafb',
  paddingBottom: '0.5rem'
}

const contextDisplayStyle = {
  backgroundColor: '#f0f8ff',
  padding: '1.5rem',
  borderRadius: '8px',
  marginBottom: '2rem',
  border: '2px solid #61dafb'
}

const analyticsContainerStyle = {
  backgroundColor: '#f9f9f9',
  padding: '1.5rem',
  borderRadius: '8px',
  marginBottom: '2rem'
}

const analyticsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1rem',
  marginBottom: '1.5rem'
}

const analyticCardStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  textAlign: 'center'
}

const analyticLabelStyle = {
  fontSize: '0.9rem',
  color: '#666',
  marginBottom: '0.5rem'
}

const analyticValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#61dafb'
}

const savingsContainerStyle = {
  backgroundColor: 'white',
  padding: '1rem',
  borderRadius: '8px',
  marginTop: '1rem',
  border: '2px solid #4CAF50'
}

const savingsHighlightStyle = {
  fontSize: '1.2rem',
  fontWeight: 'bold',
  color: '#4CAF50',
  marginTop: '0.5rem'
}

const cartContainerStyle = {
  backgroundColor: '#fff',
  padding: '1.5rem',
  borderRadius: '8px',
  marginBottom: '2rem'
}

const emptyCartStyle = {
  padding: '2rem',
  textAlign: 'center',
  color: '#999',
  fontSize: '1.1rem'
}

const categoryGroupStyle = {
  marginBottom: '1.5rem'
}

const categoryTitleStyle = {
  fontSize: '1.2rem',
  color: '#444',
  marginBottom: '1rem',
  fontWeight: '600'
}

const itemsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
}

const cartItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem',
  backgroundColor: '#f9f9f9',
  borderRadius: '6px',
  borderLeft: '4px solid #61dafb'
}

const itemInfoStyle = {
  flex: 1
}

const itemNameStyle = {
  margin: '0 0 0.5rem 0',
  color: '#333',
  fontSize: '1.1rem'
}

const itemPriceStyle = {
  margin: '0',
  color: '#666',
  fontSize: '0.95rem'
}

const itemControlsStyle = {
  display: 'flex',
  gap: '0.5rem',
  alignItems: 'center',
  flexWrap: 'wrap'
}

const quantityControlStyle = {
  display: 'flex',
  gap: '0.3rem',
  alignItems: 'center'
}

const quantityLabelStyle = {
  fontSize: '0.9rem'
}

const quantityInputStyle = {
  width: '50px',
  padding: '0.3rem',
  borderRadius: '4px',
  border: '1px solid #ddd',
  fontSize: '0.9rem'
}

const subtotalStyle = {
  fontWeight: 'bold',
  color: '#4CAF50',
  minWidth: '120px'
}

const favoriteButtonStyle = {
  padding: '0.4rem 0.6rem',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '1rem',
  backgroundColor: '#fff3cd',
  border: '1px solid #ffc107'
}

const removeButtonStyle = {
  padding: '0.4rem 0.8rem',
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '0.9rem'
}

const clearButtonStyle = {
  marginTop: '1.5rem',
  padding: '0.8rem 1.5rem',
  backgroundColor: '#c0392b',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '1rem'
}

const productsContainerStyle = {
  backgroundColor: '#fff',
  padding: '1.5rem',
  borderRadius: '8px',
  marginBottom: '2rem'
}

const productsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: '1.5rem'
}

const productCardStyle = {
  backgroundColor: '#f9f9f9',
  padding: '1.5rem',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  transition: 'transform 0.2s'
}

const productNameStyle = {
  margin: '0 0 0.5rem 0',
  color: '#333'
}

const productCategoryStyle = {
  margin: '0 0 0.5rem 0',
  fontSize: '0.85rem',
  color: '#888',
  fontWeight: '600'
}

const productDescriptionStyle = {
  margin: '0.5rem 0',
  fontSize: '0.9rem',
  color: '#666'
}

const productPriceStyle = {
  margin: '0.5rem 0',
  fontSize: '1.3rem',
  fontWeight: 'bold',
  color: '#4CAF50'
}

const addButtonStyle = {
  width: '100%',
  padding: '0.8rem',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  marginTop: '0.5rem'
}

const favoritesContainerStyle = {
  backgroundColor: '#fff',
  padding: '1.5rem',
  borderRadius: '8px'
}

const favoritesList = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem'
}

const favoriteItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.8rem',
  backgroundColor: '#fff5e6',
  borderRadius: '4px',
  border: '1px solid #ffc107'
}

const removeFavButtonStyle = {
  padding: '0.3rem 0.7rem',
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '0.9rem'
}

export default Cart
