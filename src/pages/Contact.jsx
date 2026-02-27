import { useState } from 'react'
import { useAppContext } from '../context/useAppContext'

function Contact() {
  const { state, incrementNotifications } = useAppContext()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      incrementNotifications()
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  return (
    <div style={pageStyle}>
      <h1>📧 Contact Us</h1>
      <p style={subtitleStyle}>Get in touch with us - we'd love to hear from you!</p>

      <div style={contactContainerStyle}>
        {/* User Info Card */}
        <div style={infoSectionStyle}>
          <h2>Your Profile</h2>
          <div style={profileCardStyle}>
            <p><strong>Name:</strong> {state.userProfile.name}</p>
            <p><strong>Email:</strong> {state.userProfile.email}</p>
            <p><strong>Notifications:</strong> {state.notifications}</p>
            <p style={helperTextStyle}>
              💡 When you submit this form, your notification count increases (using Context + useReducer)
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div style={formSectionStyle}>
          <h2>Send us a Message</h2>
          {submitted && (
            <div style={successMessageStyle}>
              ✅ Thank you for your message! We'll get back to you soon.
              Your notification count increased to {state.notifications}
            </div>
          )}
          <form onSubmit={handleSubmit} style={formStyle}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                style={inputStyle}
                required
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                style={inputStyle}
                required
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                style={textareaStyle}
                required
              />
            </div>

            <button type="submit" style={submitButtonStyle}>
              📤 Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Info Cards */}
      <div style={infoCardsGridStyle}>
        <div style={infoCardStyle}>
          <h3>📍 Address</h3>
          <p>123 React Street<br />JavaScript City, JS 12345</p>
        </div>
        <div style={infoCardStyle}>
          <h3>📞 Phone</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        <div style={infoCardStyle}>
          <h3>✉️ Email</h3>
          <p>support@myapp.com</p>
        </div>
        <div style={infoCardStyle}>
          <h3>⏰ Business Hours</h3>
          <p>Mon - Fri: 9AM - 6PM<br />Sat - Sun: Closed</p>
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
  fontSize: '1.1rem',
  color: '#666',
  marginBottom: '2rem'
}

const contactContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem',
  marginBottom: '3rem'
}

const infoSectionStyle = {
  backgroundColor: '#e3f2fd',
  border: '2px solid #2196f3',
  borderRadius: '8px',
  padding: '2rem'
}

const profileCardStyle = {
  backgroundColor: 'white',
  padding: '1.5rem',
  borderRadius: '6px',
  marginTop: '1rem',
  lineHeight: '1.8'
}

const helperTextStyle = {
  color: '#1976d2',
  fontSize: '0.95rem',
  marginTop: '1rem',
  fontStyle: 'italic'
}

const formSectionStyle = {
  backgroundColor: '#f5f5f5',
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '2rem'
}

const formStyle = {
  marginTop: '1rem'
}

const formGroupStyle = {
  marginBottom: '1.5rem'
}

const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: 'bold',
  color: '#333'
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: '6px',
  border: '1px solid #ddd',
  fontSize: '1rem',
  boxSizing: 'border-box',
  fontFamily: 'inherit'
}

const textareaStyle = {
  ...inputStyle,
  minHeight: '150px',
  resize: 'vertical',
  fontFamily: 'inherit'
}

const submitButtonStyle = {
  backgroundColor: '#2196f3',
  color: 'white',
  border: 'none',
  padding: '0.75rem 2rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem',
  transition: 'all 0.3s ease'
}

const successMessageStyle = {
  backgroundColor: '#c8e6c9',
  border: '2px solid #4caf50',
  borderRadius: '6px',
  padding: '1rem',
  marginBottom: '1.5rem',
  color: '#2e7d32'
}

const infoCardsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem'
}

const infoCardStyle = {
  backgroundColor: '#fff9c4',
  border: '2px solid #fbc02d',
  borderRadius: '8px',
  padding: '1.5rem',
  textAlign: 'center'
}

export default Contact
