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

// const sampleVideos = [
//   {
//     id: 1,
//     src: 'https://ik.imagekit.io/jml6p5rz9/98bdbaea-79fc-49fe-91aa-13c6bb16511f_IbTvSo4d1',
//     description: 'Delicious biryani from our partner — long description trimmed to two lines in UI.',
//     storeUrl: '#',
//   },
//   {
//     id: 2,
//     src: 'https://ik.imagekit.io/jml6p5rz9/98bdbaea-79fc-49fe-91aa-13c6bb16511f_IbTvSo4d1',
//     description: 'Fresh sushi rolls available now. Order for pickup or delivery.',
//     storeUrl: '#',
//   },
//   {
//     id: 3,
//     src: 'https://ik.imagekit.io/jml6p5rz9/98bdbaea-79fc-49fe-91aa-13c6bb16511f_IbTvSo4d1',
//     description: 'Iced coffee with chocolate drizzle and a hint of sea salt.',
//     storeUrl: '#',
//   },
// ]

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

  return (
    <>
      <div className="reels-container" ref={containerRef}>
        {videos.map((v) => (
          <div className="reel-item" key={v._id}>
            <video
              className="reel-video"
              src={v.video}
              playsInline
              webkit-playsinline="true"
              loop
              preload="metadata"
            />

            <div className="reel-overlay">
              <div className="reel-description" title={v.description}>
                {v.description}
              </div>
              <Link
                className="visit-store-btn"
                to={"/food-partner/" + v.foodPartner}
                target="_blank"
                rel="noreferrer"
              >
                Visit Store
              </Link>
            </div>

            <div className="reel-actions">
              <div className="action-item">
                <button className="action-btn like" aria-label="like">
                  <FaRegHeart />
                </button>
                <div className="action-count">{v.likes || 0}</div>
              </div>

              <div className="action-item">
                <button className="action-btn comment" aria-label="comment">
                  <FaRegComment />
                </button>
                <div className="action-count">{v.comments || 0}</div>
              </div>

              <div className="action-item">
                <button className="action-btn save" aria-label="save">
                  <FaRegBookmark />
                </button>
                <div className="action-count">{v.saves || 0}</div>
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
