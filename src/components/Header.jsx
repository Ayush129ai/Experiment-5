import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAppContext } from '../context/useAppContext'

function Header() {
  const { state } = useAppContext()
  const cart = useSelector(state => state.cart)
  const favorites = useSelector(state => state.favorites)

  const cartBadge = cart.reduce((sum, item) => sum + item.quantity, 0)
  const favoritesBadge = favorites.length

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>MyApp</h1>
        <p style={subtitleStyle}>Your Amazing React SPA (Exp 5 - Redux + Context)</p>

        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          <Link to="/projects" style={linkStyle}>Projects</Link>
          <Link to="/react-class" style={linkStyle}>React Class</Link>
          <Link to="/backend" style={linkStyle}>Backend</Link>
          <Link to="/analytics" style={linkStyle}>Analytics</Link>
          <Link to="/cart" style={linkStyle}>
            Cart {cartBadge > 0 && <span style={badgeStyle}>{cartBadge}</span>}
          </Link>
        </nav>

        <div style={statusBarStyle}>
          <span style={statusItemStyle}>
            🛒 Cart: {cartBadge} item{cartBadge !== 1 ? 's' : ''}
          </span>
          <span style={statusItemStyle}>
            ❤️ Favorites: {favoritesBadge}
          </span>
          <span style={statusItemStyle}>
            🌓 Theme: {state.theme.toUpperCase()}
          </span>
        </div>
      </div>
    </header>
  )
}

const headerStyle = {
  backgroundColor: '#282c34',
  color: 'white',
  padding: '2rem 0',
  textAlign: 'center',
  borderBottom: '3px solid #61dafb'
}

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
}

const titleStyle = {
  margin: '0 0 0.5rem 0',
  fontSize: '2.5rem'
}

const subtitleStyle = {
  margin: 0,
  fontSize: '1rem',
  opacity: 0.7
}

const navStyle = {
  marginTop: '1rem'
}

const linkStyle = {
  color: 'white',
  marginRight: '1rem',
  textDecoration: 'none',
  fontSize: '1.1rem',
  position: 'relative',
  transition: 'all 0.3s ease'
}

const badgeStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  borderRadius: '50%',
  padding: '0.2rem 0.5rem',
  marginLeft: '0.5rem',
  fontSize: '0.8rem',
  fontWeight: 'bold'
}

const statusBarStyle = {
  marginTop: '1rem',
  paddingTop: '1rem',
  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  display: 'flex',
  justifyContent: 'center',
  gap: '2rem',
  fontSize: '0.95rem'
}

const statusItemStyle = {
  padding: '0.5rem 1rem',
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '4px'
}

export default Header
