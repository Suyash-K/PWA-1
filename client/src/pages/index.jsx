import React from 'react';
import { useNavigate } from 'react-router-dom';

import backgroundImage from '@/assets/mob-app/iPhone8-171.svg';
// import logoImage from '@/assets/mob-app/Union.svg';

export default function SplashScreen() {
  const navigate = useNavigate();

  const handleScreenClick = () => {
    navigate('/welcome'); 
  };

  return (
    <div
      onClick={handleScreenClick}
      className="relative w-screen h-screen overflow-hidden cursor-pointer bg-white"
    >
      <img
        src={backgroundImage}
        alt="Background Image"
        className="absolute w-full h-full object-cover"
      />
      {/* <img
        src={logoImage}
        alt="Company Logo"
        className="absolute w-[245px] h-[67px] top-[173px] left-[65px] z-10"
      /> */}
    </div>
  );
}
