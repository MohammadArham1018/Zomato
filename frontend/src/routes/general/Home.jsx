import React, { useState, useEffect, useRef } from "react";
import "../../styles/auth.css";
import "../../styles/vars.css";
import "./reels.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import { AiFillHome } from "react-icons/ai";
import {
  FaRegBookmark,
  FaBookmark,
  FaRegHeart,
  FaRegComment,
} from "react-icons/fa";



const Home = () => {
  const containerRef = useRef(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      root: container,
      rootMargin: "0px",
      threshold: 0.75, // play when 75% visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector("video");
        if (!video) return;

        if (entry.isIntersecting) {
          // try to play; autoplay may be blocked if not muted
          video.muted = true;
          const playPromise = video.play();
          if (playPromise && playPromise.catch) playPromise.catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      });
    }, options);

    const items = container.querySelectorAll(".reel-item");
    items.forEach((it) => observer.observe(it));

    return () => {
      observer.disconnect();
    };
  }, [videos]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((response) => {
        
        
        setVideos(response.data.foodItems);
      });
  }, []);

  async function likeVideo(item)
  {
    const response = await axios.post('http://localhost:3000/api/food/like',{foodId: item._id}, {withCredentials:true});

   if( response.data.like)
   {
    
    setVideos((prev)=>
      prev.map((v)=>
      (
        v._id===item._id ?
        
           {...v, likeCount: v.likeCount +1} : v))
    
    )}
    else{
      
        setVideos((prev)=>
      prev.map((v)=>
      (
        v._id===item._id ?
        
           {...v, likeCount: v.likeCount -1} : v))
    
    )
    }
  }

  async function saveVideo(item)
  {
const response = await axios.post('http://localhost:3000/api/food/save',{foodId: item._id}, {withCredentials:true});
if(response.data.save)
{
  
  setVideos((prev)=>
      prev.map((v)=>
      (
        v._id===item._id ?
        { ...v, saveCount: (v.saveCount || 0) +1} : v))
      )
}
else{
  
    setVideos((prev)=>
      prev.map((v)=>
      (
        v._id===item._id ?
        { ...v, saveCount: (v.saveCount || 0) -1} : v))
      )
}
  }

  return (
    <>
      <div className="reels-container" ref={containerRef}>
        {videos.map((item) => (
          <div className="reel-item" key={item._id}>
            <video
              className="reel-video"
              src={item.video}
              playsInline
              webkit-playsinline="true"
              loop
              preload="metadata"
            />

            <div className="reel-overlay">
              <div className="reel-description" title={item.description}>
                {item.description}
              </div>
              <Link
                className="visit-store-btn"
                to={"/food-partner/" + item.foodPartner}
                target="_blank"
                rel="noreferrer"
              >
                Visit Store
              </Link>
            </div>

            <div className="reel-actions">
              <div className="action-item">
                <button onClick={()=>likeVideo(item)} className="action-btn like" aria-label="like">
                  <FaRegHeart />
                </button>
                <div className="action-count">{item.likeCount || 0}</div>
              </div>

              <div className="action-item">
                <button className="action-btn comment" aria-label="comment">
                  <FaRegComment />
                </button>
                <div className="action-count">{item.comments || 0}</div>
              </div>

              <div className="action-item">
                <button onClick={()=> saveVideo(item)} className="action-btn save" aria-label="save">
                  <FaRegBookmark />
                </button>
                <div className="action-count">{item.saveCount || 0}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <nav className="app-bottom-nav" aria-label="bottom navigation">
        <Link to="/" className="nav-item">
          <span className="icon">
            <AiFillHome />
          </span>
          <span>home</span>
        </Link>
        <Link to="/saved" className="nav-item">
          <span className="icon">
            <FaBookmark />
          </span>
          <span>saved</span>
        </Link>
      </nav>
    </>
  );
};

export default Home;
