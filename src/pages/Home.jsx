import { useAppContext } from '../context/useAppContext'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../redux/cartSlice'
import { addFavorite } from '../redux/favoritesSlice'
import { Link } from 'react-router-dom'

function Home() {
  const { state, toggleTheme } = useAppContext()
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
  const favorites = useSelector(state => state.favorites)

  const featuredProduct = {
    id: 99,
    name: 'Premium React Course',
    price: 79.99,
    category: 'Learning',
    description: 'Master React with hooks, context, and performance optimization'
  }

  const handleAddToCart = () => {
    dispatch(addItem(featuredProduct))
  }

  const handleAddToFavorites = () => {
    dispatch(addFavorite(featuredProduct))
  }

  return (
    <div style={pageStyle}>
      <h1>Welcome to MyApp! 👋</h1>
      <p style={subtitleStyle}>Your Amazing React Single Page Application (Exp 5)</p>

      {/* Theme Info Card */}
      <div style={infoCardStyle}>
        <h2>🌓 Current Theme: {state.theme.toUpperCase()}</h2>
        <p>The app supports light and dark themes using Context API</p>
        <button onClick={toggleTheme} style={buttonStyle}>
          Toggle Theme
        </button>
      </div>

      {/* User Welcome Card */}
      <div style={welcomeCardStyle}>
        <h2>Welcome, {state.userProfile.name}!</h2>
        <p style={userInfoStyle}>
          Email: <strong>{state.userProfile.email}</strong>
        </p>
        <p style={userInfoStyle}>
          Member since: <strong>{state.userProfile.joinDate}</strong>
        </p>
        <p style={descriptionStyle}>
          Go to <Link to="/cart" style={linkColorStyle}>Cart</Link> to shop, or <Link to="/analytics" style={linkColorStyle}>Analytics</Link> to see your stats!
        </p>
      </div>

      {/* Featured Product */}
      <div style={featuredCardStyle}>
        <h2>⭐ Featured Product</h2>
        <div style={productDetailStyle}>
          <h3>{featuredProduct.name}</h3>
          <p style={categoryStyle}>{featuredProduct.category}</p>
          <p style={descriptionStyle}>{featuredProduct.description}</p>
          <p style={priceStyle}>${featuredProduct.price}</p>
          <div style={actionButtonsStyle}>
            <button
              onClick={handleAddToCart}
              style={buttonStyle}
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={handleAddToFavorites}
              style={favoriteButtonStyle}
            >
              ❤️ Add to Favorites
            </button>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <div style={featuresStyle}>
        <h2>✨ Experiment 5 Features</h2>
        <div style={featureGridStyle}>
          <div style={featureBoxStyle}>
            <h3>🔴 Redux Toolkit</h3>
            <p>Centralized state for cart and favorites with multiple actions</p>
          </div>
          <div style={featureBoxStyle}>
            <h3>📦 useContext</h3>
            <p>Global state for theme, user profile, and notifications</p>
          </div>
          <div style={featureBoxStyle}>
            <h3>⚡ useMemo</h3>
            <p>Performance optimization with 7+ memoized computations</p>
          </div>
          <div style={featureBoxStyle}>
            <h3>🛒 Cart Page</h3>
            <p>New Experiment 5 page with Redux and useMemo</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={statsStyle}>
        <h2>📈 Your Stats</h2>
        <div style={statsGridStyle}>
          <div style={statStyle}>
            <div style={statNumberStyle}>{cart.length}</div>
            <div>Cart Items</div>
          </div>
          <div style={statStyle}>
            <div style={statNumberStyle}>{favorites.length}</div>
            <div>Favorites</div>
          </div>
          <div style={statStyle}>
            <div style={statNumberStyle}>{state.notifications}</div>
            <div>Notifications</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={navigationStyle}>
        <h2>Explore More</h2>
        <div style={navGridStyle}>
          <Link to="/projects" style={navCardStyle}>
            <div style={navCardContentStyle}>
              <h3>📁 Projects</h3>
              <p>View all projects</p>
            </div>
          </Link>
          <Link to="/about" style={navCardStyle}>
            <div style={navCardContentStyle}>
              <h3>ℹ️ About</h3>
              <p>Learn about us</p>
            </div>
          </Link>
          <Link to="/contact" style={navCardStyle}>
            <div style={navCardContentStyle}>
              <h3>✉️ Contact</h3>
              <p>Get in touch</p>
            </div>
          </Link>
          <Link to="/analytics" style={navCardStyle}>
            <div style={navCardContentStyle}>
              <h3>📊 Analytics</h3>
              <p>Manage your items</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

// Styles
const pageStyle = {
  fontFamily: 'system-ui, -apple-system, sans-serif'
}

const subtitleStyle = {
  fontSize: '1.2rem',
  color: '#666',
  marginBottom: '2rem'
}

const infoCardStyle = {
  backgroundColor: '#e8f5e9',
  border: '2px solid #4caf50',
  borderRadius: '8px',
  padding: '2rem',
  marginBottom: '2rem',
  textAlign: 'center'
}

const welcomeCardStyle = {
  backgroundColor: '#f3e5f5',
  border: '2px solid #9c27b0',
  borderRadius: '8px',
  padding: '2rem',
  marginBottom: '2rem'
}

const userInfoStyle = {
  margin: '0.5rem 0',
  fontSize: '1.1rem'
}

const featuredCardStyle = {
  backgroundColor: '#fff3e0',
  border: '2px solid #ff9800',
  borderRadius: '8px',
  padding: '2rem',
  marginBottom: '2rem'
}

const productDetailStyle = {
  marginTop: '1rem'
}

const categoryStyle = {
  color: '#7f8c8d',
  fontSize: '0.95rem',
  margin: '0.5rem 0'
}

const descriptionStyle = {
  color: '#555',
  lineHeight: '1.6',
  margin: '1rem 0'
}

const priceStyle = {
  fontSize: '1.8rem',
  fontWeight: 'bold',
  color: '#27ae60',
  margin: '1rem 0'
}

const actionButtonsStyle = {
  display: 'flex',
  gap: '1rem',
  marginTop: '1.5rem',
  flexWrap: 'wrap'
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

const favoriteButtonStyle = {
  backgroundColor: '#f48fb1',
  color: 'white',
  border: 'none',
  padding: '0.75rem 1.5rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem',
  transition: 'all 0.3s ease'
}

const linkColorStyle = {
  color: '#0288d1',
  textDecoration: 'none',
  fontWeight: 'bold'
}

const featuresStyle = {
  marginBottom: '2rem'
}

const featureGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
  marginTop: '1rem'
}

const featureBoxStyle = {
  backgroundColor: '#f5f5f5',
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1.5rem',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
}

const statsStyle = {
  backgroundColor: '#ecf0f1',
  padding: '2rem',
  borderRadius: '8px',
  marginBottom: '2rem'
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  gap: '1rem',
  marginTop: '1rem'
}

const statStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '6px',
  textAlign: 'center',
  border: '2px solid #61dafb'
}

const statNumberStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#282c34',
  marginBottom: '0.5rem'
}

const navigationStyle = {
  marginBottom: '2rem'
}

const navGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1.5rem',
  marginTop: '1rem'
}

const navCardStyle = {
  textDecoration: 'none',
  color: 'inherit'
}

const navCardContentStyle = {
  backgroundColor: '#e3f2fd',
  border: '2px solid #2196f3',
  borderRadius: '8px',
  padding: '1.5rem',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  cursor: 'pointer'
}

export default Home
