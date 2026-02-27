import React from 'react'
import { Link } from 'react-router-dom'

const sampleProjects = [
  { id: 1, title: 'Personal Portfolio', desc: 'A showcase of projects, skills and contact info.' },
  { id: 2, title: 'E-commerce UI', desc: 'Product listing, cart and checkout flows.' },
  { id: 3, title: 'Event Page', desc: 'Event details with RSVP and schedule.' }
]

export default function Projects() {
  return (
    <section style={container}>
      <h2>Projects</h2>
      <p>Here are some sample projects related to this site. Click any project for details.</p>

      <div style={grid}>
        {sampleProjects.map(p => (
          <div key={p.id} style={card}>
            <h3>{p.title}</h3>
            <p style={{ marginBottom: '1rem' }}>{p.desc}</p>
            <Link to={`/projects/${p.id}`} style={linkBtn}>View Details</Link>
          </div>
        ))}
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

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1rem',
  marginTop: '1rem'
}

const card = {
  padding: '1rem',
  border: '1px solid #eaeaea',
  borderRadius: '6px'
}

const linkBtn = {
  display: 'inline-block',
  padding: '0.45rem 0.75rem',
  background: '#61dafb',
  color: '#042',
  borderRadius: '4px',
  textDecoration: 'none',
  fontWeight: 600
}