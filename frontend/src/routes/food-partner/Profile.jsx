import React, { useState, useEffect } from "react";
import "./profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  //   const videos = Array.from({ length: 9 }).map((_, i) => ({ id: i + 1 }))

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems);
      });
  }, [id]);

  return (
    <div className="profile-root">
      <div className="profile-header">
        <img className="avatar" src="https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D" alt=""/> 
        <div className="pills">
          <div className="pill">{profile?.name}</div>
          <div className="pill">{profile?.address}</div>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="label">total meals</div>
          <div className="value">{profile?.totalMeals}</div>
        </div>
        <div className="stat">
          <div className="label">customer served</div>
          <div className="value">{profile?.customersServed}</div>
        </div>
      </div>

      <div className="divider" />

      <div className="videos-grid">
        {videos.map((v) => (
          <div key={v.id} className="video-tile">
            <video
              className="profile-grid-video"
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
              src={v.video}
              muted
            ></video>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
