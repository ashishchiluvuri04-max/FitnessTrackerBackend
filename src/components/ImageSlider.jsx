// ai-fitness-web/src/components/ImageSlider.jsx
import React, { useState, useEffect } from 'react';

// Use paths relative to the public folder
const images = [
  { id: 1, url: '/images/gym.jpg', caption: 'Achieve Your Fitness Goals!' }, 
  { id: 2, url: '/images/food.jpg', caption: 'Personalized Nutrition Plans' },
  { id: 3, url: '/images/chat.jpg', caption: 'Ask Our AI Assistant Anything' },
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval); 
  }, []);

  const currentImage = images[currentIndex];
  
  return (
    <div style={{ 
      position: 'relative',
      width: '100%', 
      height: '350px', 
      overflow: 'hidden', 
      marginBottom: '30px',
      boxShadow: '0 4px 15px rgba(0, 255, 192, 0.2)',
      backgroundImage: `url(${currentImage.url})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      transition: 'background-image 1s ease-in-out'
    }}>
      
      {/* Overlay Text */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--highlight-color)' }}>{currentImage.caption}</h2>
        <p>Swipe (or wait) to see more features...</p>
      </div>

      {/* Dot Indicators */}
      <div style={{ 
        position: 'absolute', 
        bottom: '10px', 
        width: '100%', 
        textAlign: 'center' 
      }}>
        {images.map((_, index) => (
          <span
            key={index}
            style={{
              height: '10px',
              width: '10px',
              margin: '0 5px',
              backgroundColor: index === currentIndex ? 'var(--highlight-color)' : '#bbb',
              borderRadius: '50%',
              display: 'inline-block',
              cursor: 'pointer'
            }}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;