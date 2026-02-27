import React from 'react'

export default function Backend() {
  return (
    <section style={container}>
      <h2>Backend Dashboard</h2>
      <p>This is a simple backend/admin-style page. Add backend content here (stats, admin tools, etc.).</p>
      <div style={box}>
        <strong>Status:</strong> All systems operational ✅
      </div>
    </section>
  )
}

const container = {
  padding: '1rem',
  background: '#fff',
  borderRadius: '6px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
}

const box = {
  marginTop: '1rem',
  padding: '1rem',
  background: '#f6f8fa',
  borderRadius: '4px'
}
