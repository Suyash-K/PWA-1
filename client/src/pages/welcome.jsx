import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import welcomeBanner from '@/assets/mob-app/Welcome-Banner.svg';
import logo from '@/assets/mob-app/Union.svg';
import mobileIcon from '@/assets/mob-app/mobile-no-logo.svg';
import changeTenantIcon from '@/assets/mob-app/Change-Tenant.svg';
import changeClubIcon from '@/assets/mob-app/Change-Club.svg';

export default function WelcomePage() {
  const [mobileNumber, setMobileNumber] = useState('');
  const navigate = useNavigate();

  const indiMobileRegex = /^[6-9]\d{9}$/;
  const isLoginDisabled = !indiMobileRegex.test(mobileNumber);

  const handleLogin = () => {
    if (isLoginDisabled) return;
    // console.log('Logging in with:', mobileNumber);
    navigate('/verify'); 
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!isLoginDisabled) {
        handleLogin();
      }
    }
  };

  const handleMobileNumberChange = (e) => {
    const value = e.target.value;
    if (/^[0-9]*$/.test(value)) {
      setMobileNumber(value);
    }
  };

  return (

    <div className="w-screen h-screen bg-white font-['Poppins'] flex flex-col">
      
      <div className="relative flex-shrink-0">
        <img 
          src={welcomeBanner} 
          alt="Welcome banner" 
          className="w-full h-auto" 
        />
        <div className="absolute inset-0">
            <img    
            src={logo}
              alt="Mobilytix Logo" 
              className="absolute top-[118px] left-[95px] w-[185px] h-[50px]" 
            />
            <h1 className="absolute top-[210px] left-[24px] text-white text-[30px] font-semibold leading-none">
              Welcome!
            </h1>
            <p className="absolute top-[264px] left-[24px] text-white text-base font-normal leading-none">
              Log in to your account
            </p>
        </div>
      </div>

      <main className="flex-grow p-6 flex flex-col">
        <div>
            <label htmlFor="mobile" className="text-xs font-normal text-black">
              Mobile number
            </label>
            
            <div className="relative mt-[8px]">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img 
                  src={mobileIcon}
                  alt="Mobile icon" 
                  className="w-4 h-4" 
                />
              </div>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                id="mobile"
                value={mobileNumber}
                onChange={handleMobileNumberChange}
                onKeyDown={handleKeyDown}
                placeholder="Enter mobile number"
                className="w-full h-12 pl-10 pr-4 border border-[#E3E3E3] rounded-lg text-sm placeholder:text-[#B0B0B0] focus:ring-blue-500 focus:border-blue-500"
                maxLength="10"
                autoComplete="off"  //change later
              />
            </div>
        </div>

        <div className="flex-grow"></div>

        <button
          onClick={handleLogin}
          disabled={isLoginDisabled}
          className={`w-full h-14 text-white font-semibold rounded-xl transition-opacity duration-300 ${isLoginDisabled ? 'opacity-40 cursor-not-allowed' : 'opacity-100'} bg-blue-600`}
        >
          Login
        </button>

        <p className="text-center text-sm mt-4 font-normal text-black">
          Don’t have an account?{' '}
          <Link to="/clubs" className="font-medium text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </main>
      
      <footer className="flex-shrink-0 w-full h-[58px] bg-[#F9F9F9] flex items-center justify-around border-t border-gray-200">
        <Link to="/tenants">
          <img 
            src={changeTenantIcon} 
            alt="Change Tenant" 
            className="h-[18px]" 
          />
        </Link>
        <div className="w-px h-6 bg-gray-300"></div>
        <Link to="/clubs">
          <img 
            src={changeClubIcon}
            alt="Change Club" 
            className="h-[18px]" 
          />
        </Link>
      </footer>
    </div>
  );
}