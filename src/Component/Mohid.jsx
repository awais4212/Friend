import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import './Mohid.css';

const Mohid = () => {
  const [balloons, setBalloons] = useState([]);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Generate random balloons
    const newBalloons = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4
    }));
    setBalloons(newBalloons);

    // Generate confetti
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'][Math.floor(Math.random() * 5)]
    }));
    setConfetti(newConfetti);
  }, []);

  return (
    <>
    <Navbar/>
    <div className="birthday-container">
      {/* Confetti */}
      {confetti.map(conf => (
        <div
          key={conf.id}
          className="confetti"
          style={{
            left: `${conf.left}%`,
            backgroundColor: conf.color,
            animationDelay: `${conf.delay}s`
          }}
        />
      ))}

      {/* Balloons */}
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className="balloon"
          style={{
            left: `${balloon.left}%`,
            animationDuration: `${balloon.duration}s`,
            animationDelay: `${balloon.delay}s`
          }}
        >
          🎈
        </div>
      ))}

      {/* Main Card */}
      <div className="birthday-card">
        {/* Emoji Header */}
        <div className="emoji-header">
          🎉
        </div>

        {/* Birthday Message */}
        <h1 className="birthday-title">
          Happy Belated Birthday!
        </h1>

        <h2 className="birthday-name">
          Mohid 🎂
        </h2>

        {/* Message */}
        <p className="birthday-message">
          Wishing you a year filled with joy, success, and countless amazing moments! 
          May all your dreams come true! 🌟
        </p>

        {/* Decorative Elements */}
        <div className="decorative-emojis">
          <span>🎁</span>
          <span>🎊</span>
          <span>🎈</span>
          <span>🎂</span>
          <span>🎉</span>
        </div>
      </div>
    </div>
    
    </>
  );
};

export default Mohid;