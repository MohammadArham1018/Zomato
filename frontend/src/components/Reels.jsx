import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import {
  FaRegBookmark,
  FaRegHeart,
  FaRegComment,
  FaBookmark,
} from "react-icons/fa";



const Reels = ({ fetchUrl, initialVideos = [] }) => {
  const containerRef = useRef(null);
  const [videos, setVideos] = useState(initialVideos || []);

  useEffect(() => {
    if (!fetchUrl) return;
    axios
      .get(fetchUrl, { withCredentials: true })
      .then((response) => {
        // support different response shapes (home: { foodItems: [...] }, saved: { savedFoods: [...] })
        if (response.data.foodItems) {
          setVideos(response.data.foodItems);
        } else if (response.data.savedFoods) {
          const savedFoods = response.data.savedFoods.map((item) => {
            // support different shapes: video may be a string URL or an object returned by the storage service
            const rawVideo = item && item.food ? item.food.video : undefined;
            const videoUrl = typeof rawVideo === "string" ? rawVideo : rawVideo?.url || "";

            return {
              _id: item.food?._id,
              video: videoUrl,
              description: item.food?.description,
              likeCount: item.food?.likeCount,
              saveCount: item.food?.saveCount || item.food?.savesCount || 0,
              comments: item.food?.commentsCount || 0,
              foodPartner: item.food?.foodPartner,
            };
          });
          setVideos(savedFoods.filter((v) => v._id));
        } else if (Array.isArray(response.data)) {
          setVideos(response.data);
        } else if (response.data) {
          // fallback: try to use response.data directly
          setVideos(response.data);
        }
      })
      .catch(() => {});
  }, [fetchUrl]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      root: container,
      rootMargin: "0px",
      threshold: 0.75,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector("video");
        if (!video) return;

        if (entry.isIntersecting) {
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

  async function likeVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: item._id },
        { withCredentials: true }
      );

      if (response.data.like) {
        setVideos((prev) =>
          prev.map((v) => (v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v))
        );
      } else {
        setVideos((prev) =>
          prev.map((v) => (v._id === item._id ? { ...v, likeCount: (v.likeCount || 1) - 1 } : v))
        );
      }
    } catch (err) {
      // ignore
    }
  }

  async function saveVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: item._id },
        { withCredentials: true }
      );

      if (response.data.save) {
        setVideos((prev) =>
          prev.map((v) => (v._id === item._id ? { ...v, saveCount: (v.saveCount || 0) + 1 } : v))
        );
      } else {
        // fixed typo: _1d -> _id
        setVideos((prev) =>
          prev.map((v) => (v._id === item._id ? { ...v, saveCount: (v.saveCount || 1) - 1 } : v))
        );
      }
    } catch (err) {
      // ignore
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
            onError={async (e) => {
              // If the video fails to load (CORS or hosted url issues), try fetching as a blob and use an object URL as a fallback.
              try {
                const url = item.video;
                if (!url) return;
                const resp = await fetch(url, { mode: 'cors' });
                if (!resp.ok) return;
                const blob = await resp.blob();
                const objUrl = URL.createObjectURL(blob);
                e.target.src = objUrl;
                // attempt to play the video after replacing src
                e.target.muted = true;
                const p = e.target.play();
                if (p && p.catch) p.catch(() => {});
              } catch (err) {
                // leave black poster if fetch fails
              }
            }}
          />

          <div className="reel-overlay">
            <div className="reel-description" title={item.description}>
              {item.description}
            </div>
            <Link className="visit-store-btn" to={"/food-partner/" + item.foodPartner} target="_blank" rel="noreferrer">
              Visit Store
            </Link>
          </div>

          <div className="reel-actions">
            <div className="action-item">
              <button onClick={() => likeVideo(item)} className="action-btn like" aria-label="like">
                <FaRegHeart />
              </button>
              <div className="action-count">{item.likeCount || 0}</div>
            </div>

            <div className="action-item">
              <button className="action-btn comment" aria-label="comment">
                <FaRegComment />
              </button>
              <div className="action-count">{item.comments || item.commentsCount || 0}</div>
            </div>

            <div className="action-item">
              <button onClick={() => saveVideo(item)} className="action-btn save" aria-label="save">
                <FaRegBookmark />
              </button>
              <div className="action-count">{item.saveCount || item.savesCount || 0}</div>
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

export default Reels;
