import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './redux/store'
import { AppProvider } from './context/AppContext'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Backend from './pages/Backend'
import Analytics from './pages/Analytics'
import Cart from './pages/Cart'
import MuiVsBootstrap from './pages/react-class/MuiVsBootstrap'
import Header from './components/Header'
import NotFound from './components/NotFound'
import './App.css' 

function App() {
  return (
    <Provider store={store}>
      <AppProvider>
        <Router>
          <Header />
          
          <main style={mainStyle}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/backend" element={<Backend />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/react-class" element={<MuiVsBootstrap />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </Router>
      </AppProvider>
    </Provider>
  )
}

const navStyle = {
  backgroundColor: '#333',
  padding: '1rem',
  marginBottom: '2rem'
}

const linkStyle = {
  color: 'white',
  marginRight: '1.5rem',
  textDecoration: 'none',
  fontSize: '1.1rem'
}

const mainStyle = {
  padding: '2rem',
  maxWidth: '1200px',
  margin: '0 auto'
}

export default App
