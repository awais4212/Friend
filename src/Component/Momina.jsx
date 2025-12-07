import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const TeddyBearPage = () => {
  const [ballPosition, setBallPosition] = useState({ x: 50, y: 30 });
  const [bearPosition, setBearPosition] = useState({ x: 50, y: 60 });
  const [isJumping, setIsJumping] = useState(false);

  useEffect(() => {
    // Animate ball bouncing
    const ballInterval = setInterval(() => {
      setBallPosition(prev => ({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 40
      }));
    }, 2000);

    // Bear follows ball
    const bearInterval = setInterval(() => {
      setBearPosition(prev => ({
        x: ballPosition.x + (Math.random() - 0.5) * 10,
        y: 60 + (Math.random() - 0.5) * 5
      }));
      
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 300);
    }, 2000);

    return () => {
      clearInterval(ballInterval);
      clearInterval(bearInterval);
    };
  }, [ballPosition.x]);

  return (
    <>
    <Navbar/>
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: "'Comic Sans MS', cursive"
    }}>
      {/* Title */}
      <h1 style={{
        position: 'absolute',
        top: '30px',
        fontSize: '3rem',
        color: '#ff6b9d',
        textShadow: '3px 3px 6px rgba(0,0,0,0.2)',
        animation: 'bounce 2s ease-in-out infinite'
      }}>
        Bhalu is Playing! 🧸
      </h1>

      {/* Playground Area */}
      <div style={{
        position: 'relative',
        width: '80%',
        maxWidth: '800px',
        height: '500px',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: '30px',
        border: '5px solid white',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        overflow: 'hidden'
      }}>
        {/* Grass */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '120px',
          background: 'linear-gradient(to bottom, #7ec850, #5fa33b)',
          borderRadius: '0 0 25px 25px'
        }} />

        {/* Flowers */}
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: '80px',
            left: `${10 + i * 12}%`,
            fontSize: '2rem',
            animation: `sway 3s ease-in-out infinite ${i * 0.3}s`
          }}>
            🌸
          </div>
        ))}

        {/* Ball */}
        <div style={{
          position: 'absolute',
          left: `${ballPosition.x}%`,
          top: `${ballPosition.y}%`,
          fontSize: '3rem',
          transition: 'all 2s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isJumping ? 'scale(1.2) rotate(360deg)' : 'scale(1) rotate(0deg)',
          filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.3))'
        }}>
          ⚽
        </div>

        {/* Teddy Bear */}
        <div style={{
          position: 'absolute',
          left: `${bearPosition.x}%`,
          bottom: `${100 - bearPosition.y}%`,
          fontSize: '5rem',
          transition: 'all 2s ease-out',
          transform: isJumping ? 'scale(1.1) translateY(-20px) rotate(5deg)' : 'scale(1) translateY(0) rotate(-5deg)',
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))',
          animation: 'wiggle 0.5s ease-in-out infinite'
        }}>
          🧸
        </div>

        {/* Stars decoration */}
        {[...Array(5)].map((_, i) => (
          <div key={`star-${i}`} style={{
            position: 'absolute',
            top: `${10 + i * 15}%`,
            left: `${5 + i * 20}%`,
            fontSize: '1.5rem',
            animation: `twinkle 1.5s ease-in-out infinite ${i * 0.3}s`,
            opacity: 0.6
          }}>
            ✨
          </div>
        ))}

        {/* Butterflies */}
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          fontSize: '2rem',
          animation: 'float 4s ease-in-out infinite'
        }}>
          🦋
        </div>

        <div style={{
          position: 'absolute',
          top: '40%',
          left: '15%',
          fontSize: '2rem',
          animation: 'float 5s ease-in-out infinite 1s'
        }}>
          🦋
        </div>
      </div>

      {/* Message */}
      <p style={{
        marginTop: '30px',
        fontSize: '1.5rem',
        color: '#ff6b9d',
        textAlign: 'center',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(255,255,255,0.8)'
      }}>
        Watch Amphibian Bhalu chasing the ball! ⚽
      </p>

      {/* CSS Animations */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }

        @keyframes sway {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, -10px); }
          50% { transform: translate(20px, 0); }
          75% { transform: translate(10px, 10px); }
        }

        @media (max-width: 768px) {
          h1 { font-size: 2rem !important; }
          p { font-size: 1.2rem !important; }
        }
      `}</style>
    </div>
    </>
  );
};

export default TeddyBearPage;