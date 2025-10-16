import React, { useEffect } from 'react'
import './reels.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useState } from 'react'
const Saved = () => {
  const items = Array.from({ length: 9 }).map((_, i) => ({ id: i + 1 }))
  const [videos, setVideos] = useState([])

   useEffect(() => {
       axios.get("http://localhost:3000/api/food/save", { withCredentials: true })
            .then(response => {
                const savedFoods = response.data.savedFoods.map((item) => ({
                    _id: item.food._id,
                    video: item.food.video,
                    description: item.food.description,
                    likeCount: item.food.likeCount,
                    savesCount: item.food.savesCount,
                    commentsCount: item.food.commentsCount,
                    foodPartner: item.food.foodPartner,
                }))
                setVideos(savedFoods)
            })
    }, [])

  return (
    <div style={{ padding: 16, paddingBottom: 84 }}>
      <h2 style={{ color: '#fff' }}>Saved</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
        {videos.map((item) => (
          <div key={item.id} style={{ background: 'rgba(255,255,255,0.04)', paddingTop: '100%', borderRadius: 8 }} >{item.video}</div>
        ))}
      </div>
      <Link to="/" className="nav-item" style={{ marginTop: 18 }}>Back to home</Link>
    </div>
  )
}

export default Saved
