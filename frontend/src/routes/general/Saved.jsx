import React from 'react'
import './reels.css'
import { Link } from 'react-router-dom'

const Saved = () => {
  const items = Array.from({ length: 9 }).map((_, i) => ({ id: i + 1 }))

  return (
    <div style={{ padding: 16, paddingBottom: 84 }}>
      <h2 style={{ color: '#fff' }}>Saved</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
        {items.map((it) => (
          <div key={it.id} style={{ background: 'rgba(255,255,255,0.04)', paddingTop: '100%', borderRadius: 8 }} />
        ))}
      </div>
      <Link to="/" className="nav-item" style={{ marginTop: 18 }}>Back to home</Link>
    </div>
  )
}

export default Saved
