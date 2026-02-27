import React from 'react'
import { useParams, Link } from 'react-router-dom'

const sampleProjects = [
  { id: 1, title: 'Personal Portfolio', desc: 'A full portfolio site showing skills, projects and contact info.' },
  { id: 2, title: 'E-commerce UI', desc: 'A storefront UI with product listing, filters and a cart.' },
  { id: 3, title: 'Event Page', desc: 'Event details, schedule and RSVP functionality.' }
]

export default function ProjectDetails() {
  const { id } = useParams()
  const proj = sampleProjects.find(p => String(p.id) === id)

  if (!proj) {
    return (
      <section style={container}>
        <h2>Project not found</h2>
        <p>We couldn’t find that project. <Link to="/projects">Back to Projects</Link></p>
      </section>
    )
  }

  return (
    <section style={container}>
      <h2>{proj.title}</h2>
      <p>{proj.desc}</p>

      <div style={box}>
        <strong>Details:</strong>
        <ul>
          <li>Tech: React, Vite</li>
          <li>Focus: Responsive UI & navigation with React Router</li>
          <li>Extras: Consistent design & reusable layouts</li>
        </ul>
      </div>

      <p style={{ marginTop: '1rem' }}><Link to="/projects">← Back to Projects</Link></p>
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