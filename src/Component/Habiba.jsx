import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const StudyingGirlPage = () => {
  const [notePage, setNotePage] = useState(1);
  const [thoughtBubbles, setThoughtBubbles] = useState([]);
  const [stars, setStars] = useState(0);

  useEffect(() => {
    // Page turning animation
    const pageInterval = setInterval(() => {
      setNotePage(prev => (prev >= 5 ? 1 : prev + 1));
    }, 3000);

    // Generate thought bubbles
    const thoughtInterval = setInterval(() => {
      const thoughts = ['💭', '💡', '🤔', '✅', '🎯'];
      const newBubble = {
        id: Date.now(),
        emoji: thoughts[Math.floor(Math.random() * thoughts.length)],
        x: 60 + Math.random() * 20
      };
      setThoughtBubbles(prev => [...prev.slice(-3), newBubble]);
    }, 4000);

    // Earn stars
    const starInterval = setInterval(() => {
      setStars(prev => prev + 1);
    }, 5000);

    return () => {
      clearInterval(pageInterval);
      clearInterval(thoughtInterval);
      clearInterval(starInterval);
    };
  }, []);

  return (
    <>
    <Navbar/>
    <div style={{
        
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Quicksand', sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
        
      {/* Floating school items */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', fontSize: '2rem', animation: 'drift 8s ease-in-out infinite', opacity: 0.4 }}>📐</div>
      <div style={{ position: 'absolute', top: '20%', right: '15%', fontSize: '2rem', animation: 'drift 10s ease-in-out infinite 2s', opacity: 0.4 }}>🖍️</div>
      <div style={{ position: 'absolute', bottom: '15%', left: '8%', fontSize: '2rem', animation: 'drift 9s ease-in-out infinite 1s', opacity: 0.4 }}>📏</div>
      <div style={{ position: 'absolute', bottom: '25%', right: '10%', fontSize: '2rem', animation: 'drift 11s ease-in-out infinite 3s', opacity: 0.4 }}>🎨</div>

      {/* Title */}
      <h1 style={{
        fontSize: '2.8rem',
        color: 'white',
        marginBottom: '30px',
        textShadow: '4px 4px 8px rgba(0,0,0,0.3)',
        animation: 'fadeIn 1s ease'
      }}>
        Focused Study Session 📖
      </h1>

      {/* Main Card */}
      <div style={{
        width: '90%',
        maxWidth: '900px',
        backgroundColor: 'white',
        borderRadius: '25px',
        padding: '50px 40px',
        boxShadow: '0 25px 70px rgba(0,0,0,0.3)',
        position: 'relative',
        animation: 'popIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
      }}>
        {/* Stars earned */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '30px',
          display: 'flex',
          gap: '5px',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#f39c12' }}>Stars:</span>
          {[...Array(Math.min(stars, 5))].map((_, i) => (
            <span key={i} style={{ fontSize: '1.8rem', animation: 'starPop 0.5s ease' }}>⭐</span>
          ))}
        </div>

        {/* Study scene */}
        <div className="study-scene" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* Left side - Girl studying */}
          <div style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '30px',
            backgroundColor: '#f8f9fa',
            borderRadius: '20px',
            boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.1)'
          }}>
            {/* Bookshelf behind */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '10px',
              fontSize: '5rem',
              opacity: 0.3,
              zIndex: 0
            }}>
              📚
            </div>

            {/* Girl with hijab */}
            <div style={{
              fontSize: '10rem',
              animation: 'breathe 4s ease-in-out infinite',
              filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.2))',
              position: 'relative',
              zIndex: 1
            }}>
              🧕🏻
            </div>

            {/* Desk with items */}
            <div style={{
              marginTop: '-30px',
              width: '100%',
              height: '80px',
              background: 'linear-gradient(to bottom, #8b4513, #654321)',
              borderRadius: '15px',
              position: 'relative',
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
              padding: '0 20px',
              zIndex: 2
            }}>
              <span style={{ fontSize: '2rem', animation: 'wiggle 2s ease-in-out infinite' }}>📓</span>
              <span style={{ fontSize: '2rem', animation: 'wiggle 2s ease-in-out infinite 0.5s' }}>✍️</span>
              <span style={{ fontSize: '2rem', animation: 'wiggle 2s ease-in-out infinite 1s' }}>📱</span>
            </div>

            {/* Thought bubbles */}
            {thoughtBubbles.map((bubble, i) => (
              <div key={bubble.id} style={{
                position: 'absolute',
                top: `${-10 - i * 15}%`,
                left: `${bubble.x}%`,
                fontSize: '2rem',
                animation: 'floatUp 3s ease-out forwards',
                opacity: 0
              }}>
                {bubble.emoji}
              </div>
            ))}
          </div>

          {/* Right side - Study materials */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            {/* Open book */}
            <div style={{
              backgroundColor: '#fff9e6',
              padding: '25px',
              borderRadius: '15px',
              border: '3px solid #f39c12',
              boxShadow: '0 8px 20px rgba(243,156,18,0.3)',
              position: 'relative'
            }}>
              <div style={{
                fontSize: '3rem',
                textAlign: 'center',
                marginBottom: '10px'
              }}>
                📖
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.9rem',
                color: '#666',
                fontStyle: 'italic'
              }}>
                <span>Page {notePage}</span>
                <span>Chapter 5</span>
              </div>
              <div style={{
                marginTop: '10px',
                height: '4px',
                width: '100%',
                backgroundColor: '#ecf0f1',
                borderRadius: '2px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${(notePage / 5) * 100}%`,
                  backgroundColor: '#f39c12',
                  transition: 'width 0.5s ease'
                }} />
              </div>
            </div>

            {/* Notes stack */}
            <div style={{
              backgroundColor: '#e8f5e9',
              padding: '20px',
              borderRadius: '15px',
              border: '3px solid #4caf50'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📝</div>
              <p style={{ margin: 0, color: '#555', fontSize: '1rem' }}>
                <strong>Today's Topics:</strong>
              </p>
              <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#666' }}>
                <li>Mathematics ✅</li>
                <li>Science 🔬</li>
                <li>Literature 📚</li>
              </ul>
            </div>

            {/* Study timer */}
            <div style={{
              backgroundColor: '#e3f2fd',
              padding: '20px',
              borderRadius: '15px',
              border: '3px solid #2196f3',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '5px' }}>⏱️</div>
              <p style={{ margin: 0, fontSize: '1.1rem', color: '#1976d2', fontWeight: 'bold' }}>
                Study Time: 2h 15m
              </p>
            </div>
          </div>
        </div>

        {/* Motivational message */}
        <div style={{
          marginTop: '35px',
          padding: '20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white',
          boxShadow: '0 8px 20px rgba(102,126,234,0.4)'
        }}>
          <p style={{
            margin: 0,
            fontSize: '1.3rem',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            "Success is the result of preparation, hard work, and learning from failure!" 🌟
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes breathe {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.02); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }

        @keyframes floatUp {
          0% { opacity: 0; transform: translateY(0) scale(0.5); }
          20% { opacity: 1; transform: translateY(-20px) scale(1); }
          100% { opacity: 0; transform: translateY(-100px) scale(0.8); }
        }

        @keyframes drift {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(20px, -20px) rotate(5deg); }
          50% { transform: translate(0, -40px) rotate(-5deg); }
          75% { transform: translate(-20px, -20px) rotate(5deg); }
        }

        @keyframes starPop {
          0% { transform: scale(0) rotate(0deg); }
          50% { transform: scale(1.3) rotate(180deg); }
          100% { transform: scale(1) rotate(360deg); }
        }

        @media (max-width: 968px) {
          .study-scene {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2rem !important;
            margin-bottom: 20px !important;
            padding: 0 20px;
          }
          
          .study-scene {
            grid-template-columns: 1fr !important;
            gap: 25px !important;
          }

          > div {
            padding: 30px 20px !important;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 1.5rem !important;
            padding: 0 10px;
          }
          
          .study-scene {
            gap: 20px !important;
          }

          > div {
            padding: 25px 15px !important;
            border-radius: 15px !important;
          }
        }
      `}</style>
    </div>
    </>
  );
};


export default StudyingGirlPage;