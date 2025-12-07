import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const Rameen = () => {
  const [meatPosition, setMeatPosition] = useState({ x: 70, y: 25 });
  const [dinoPosition, setDinoPosition] = useState({ x: 30, y: 60 });
  const [isRoaring, setIsRoaring] = useState(false);
  const [eggCount, setEggCount] = useState(0);

  useEffect(() => {
    // Animate meat moving
    const meatInterval = setInterval(() => {
      setMeatPosition(prev => ({
        x: 15 + Math.random() * 70,
        y: 15 + Math.random() * 40
      }));
    }, 2500);

    // Dino chases meat
    const dinoInterval = setInterval(() => {
      setDinoPosition(prev => ({
        x: meatPosition.x + (Math.random() - 0.5) * 15,
        y: 55 + (Math.random() - 0.5) * 8
      }));
      
      setIsRoaring(true);
      setTimeout(() => setIsRoaring(false), 400);
      
      // Random egg laying
      if (Math.random() > 0.7) {
        setEggCount(prev => prev + 1);
      }
    }, 2500);

    return () => {
      clearInterval(meatInterval);
      clearInterval(dinoInterval);
    };
  }, [meatPosition.x]);

  return (
    <>
    <Navbar/>
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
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
        color: '#2ecc71',
        textShadow: '3px 3px 6px rgba(0,0,0,0.3)',
        animation: 'bounce 2s ease-in-out infinite'
      }}>
        Dino is Hunting! 🦖
      </h1>

      {/* Playground Area */}
      <div style={{
        position: 'relative',
        width: '80%',
        maxWidth: '800px',
        height: '500px',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: '30px',
        border: '5px solid #27ae60',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        backgroundImage: 'linear-gradient(rgba(46, 204, 113, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(46, 204, 113, 0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}>
        {/* Rocky Ground */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '140px',
          background: 'linear-gradient(to bottom, #8b7355, #6b5444)',
          borderRadius: '0 0 25px 25px'
        }} />

        {/* Rocks */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: `${90 + Math.random() * 30}px`,
            left: `${10 + i * 15}%`,
            fontSize: '2.5rem',
            transform: `rotate(${Math.random() * 40 - 20}deg)`,
            filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.4))'
          }}>
            🪨
          </div>
        ))}

        {/* Cacti */}
        <div style={{
          position: 'absolute',
          bottom: '100px',
          left: '10%',
          fontSize: '3rem',
          animation: 'sway 4s ease-in-out infinite'
        }}>
          🌵
        </div>

        <div style={{
          position: 'absolute',
          bottom: '95px',
          right: '15%',
          fontSize: '2.5rem',
          animation: 'sway 5s ease-in-out infinite 1s'
        }}>
          🌵
        </div>

        {/* Meat (Food) */}
        <div style={{
          position: 'absolute',
          left: `${meatPosition.x}%`,
          top: `${meatPosition.y}%`,
          fontSize: '3rem',
          transition: 'all 2.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isRoaring ? 'scale(1.3) rotate(360deg)' : 'scale(1) rotate(0deg)',
          filter: 'drop-shadow(0 5px 15px rgba(255,0,0,0.4))',
          animation: 'pulse 1s ease-in-out infinite'
        }}>
          🍖
        </div>

        {/* Dinosaur */}
        <div style={{
          position: 'absolute',
          left: `${dinoPosition.x}%`,
          bottom: `${100 - dinoPosition.y}%`,
          fontSize: '6rem',
          transition: 'all 2.5s ease-out',
          transform: isRoaring ? 
            'scale(1.2) translateY(-30px) rotate(10deg)' : 
            'scale(1) translateY(0) rotate(-5deg)',
          filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.4))',
          animation: 'stomp 0.6s ease-in-out infinite'
        }}>
          {isRoaring ? '🦖' : '🦕'}
        </div>

        {/* Volcano in background */}
        <div style={{
          position: 'absolute',
          bottom: '100px',
          right: '5%',
          fontSize: '4rem',
          opacity: 0.6,
          animation: 'shake 3s ease-in-out infinite'
        }}>
          🌋
        </div>

        {/* Eggs */}
        {[...Array(Math.min(eggCount, 5))].map((_, i) => (
          <div key={`egg-${i}`} style={{
            position: 'absolute',
            bottom: `${120 + i * 5}px`,
            left: `${20 + i * 10}%`,
            fontSize: '2rem',
            animation: `appear 0.5s ease-out`
          }}>
            🥚
          </div>
        ))}

        {/* Flying Pterodactyls */}
        <div style={{
          position: 'absolute',
          top: '15%',
          right: '20%',
          fontSize: '2.5rem',
          animation: 'fly 6s ease-in-out infinite'
        }}>
          🦅
        </div>

        <div style={{
          position: 'absolute',
          top: '30%',
          left: '10%',
          fontSize: '2rem',
          animation: 'fly 7s ease-in-out infinite 2s'
        }}>
          🦅
        </div>

        {/* Bones scattered */}
        <div style={{
          position: 'absolute',
          bottom: '110px',
          left: '40%',
          fontSize: '1.5rem',
          opacity: 0.7,
          transform: 'rotate(45deg)'
        }}>
          🦴
        </div>

        <div style={{
          position: 'absolute',
          bottom: '105px',
          right: '35%',
          fontSize: '1.5rem',
          opacity: 0.7,
          transform: 'rotate(-30deg)'
        }}>
          🦴
        </div>
      </div>

      {/* Message */}
      <div style={{
        marginTop: '30px',
        textAlign: 'center'
      }}>
        <p style={{
          fontSize: '1.5rem',
          color: '#2ecc71',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(255,255,255,0.8)',
          marginBottom: '10px'
        }}>
          Watch the dino hunt for food! 🦖🍖
        </p>
        <p style={{
          fontSize: '1.2rem',
          color: '#27ae60',
          fontWeight: 'bold'
        }}>
          Eggs laid: {eggCount} 🥚
        </p>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes stomp {
          0%, 100% { transform: rotate(-5deg) translateY(0); }
          50% { transform: rotate(5deg) translateY(-5px); }
        }

        @keyframes sway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-3px); }
          75% { transform: translateX(3px); }
        }

        @keyframes fly {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(50px, -20px); }
          50% { transform: translate(100px, 0); }
          75% { transform: translate(50px, 20px); }
        }

        @keyframes appear {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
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

export default Rameen;