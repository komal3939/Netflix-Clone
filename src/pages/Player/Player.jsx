import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useParams, useNavigate } from 'react-router-dom';  // Import useNavigate

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();  // Initialize navigate
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZmI0MDQwZGIxZDMwYTg1MDgwMWEzMTI4NjNjZjJhNCIsIm5iZiI6MTc1NDM2ODY2Ni44NTQsInN1YiI6IjY4OTE4YTlhZDBjNTQ0M2ExZWRlNzA1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Rb0cEN_-bExDV5-mudsQYlN-CdsQ1P8w98e1E38NpIA'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          setApiData(data.results[0]); // First trailer/video result
        } else {
          setError("No trailer found.");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load trailer.");
        setLoading(false);
      });
  }, [id]); // Also good practice to add id as dependency

  if (loading) {
    return <div className="player">Loading trailer...</div>;
  }

  if (error) {
    return <div className="player">Error: {error}</div>;
  }

  return (
    <div className='player'>
      <img
        src={back_arrow_icon}
        alt="Back"
        style={{ cursor: 'pointer' }}
        onClick={() => navigate(-1)} // Navigate back on click
      />
      <iframe
        width='90%'
        height='500'
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title='Trailer'
        frameBorder='0'
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p><strong>Published:</strong> {apiData.published_at?.slice(0, 10) || "N/A"}</p>
        <p><strong>Name:</strong> {apiData.name}</p>
        <p><strong>Type:</strong> {apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;
