import React, { useState, useRef, useEffect } from 'react'
import './create-food.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreateFood = () => {
  const [videoFile, setVideoFile] = useState(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const videoRef = useRef(null)

  const navigate = useNavigate()

  const onVideoChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return setVideoFile(null)
    if (!file.type.startsWith('video/')) {
      alert('Please select a video file')
      return
    }
    setVideoFile(file)
  }

  // create a stable object URL for the preview and revoke it when file changes
  const [videoUrl, setVideoUrl] = useState(null)
  useEffect(() => {
    if (!videoFile) {
      setVideoUrl(null)
      return
    }
    const url = URL.createObjectURL(videoFile)
    setVideoUrl(url)
    return () => {
      URL.revokeObjectURL(url)
    }
  }, [videoFile])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return alert('Please enter a name')
    if (!description.trim()) return alert('Please enter a description')

    const form = new FormData()
    form.append('name', name)
    form.append('description', description)
    if (videoFile) form.append('video', videoFile) 

     const response =  await axios.post('http://localhost:3000/api/food', form, {
        withCredentials: true,
      });
      console.log(response.data);
      navigate('/')
      

    // // For now we'll just log the keys to show it's prepared.
    // for (const pair of form.entries()) {
    //   // eslint-disable-next-line no-console
    //   console.log(pair[0], pair[1])
    // }

    // alert('Submitted (see console)')
  }

  return (
    <div className="create-food-root">
      <div className="cf-title">Create Food</div>

      <form className="cf-form" onSubmit={handleSubmit}>
        <div className="cf-field">
          <label className="cf-label">Video</label>
          <input
            className="cf-input"
            type="file"
            name="video"
            accept="video/*"
            onChange={onVideoChange}
          />
        </div>

        {videoFile && (
          <div className="cf-video-preview">
            <video
              ref={videoRef}
              src={videoUrl}
              controls
            />
          </div>
        )}

        <div className="cf-field">
          <label className="cf-label">Name</label>
          <input
            className="cf-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Chicken Biryani"
          />
        </div>

        <div className="cf-field">
          <label className="cf-label">Description</label>
          <textarea
            className="cf-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description (ingredients, spicy level...)"
          />
        </div>

        <div className="cf-actions">
          <button type="submit" className="cf-btn">Create</button>
        </div>
      </form>
    </div>
  )
}

export default CreateFood