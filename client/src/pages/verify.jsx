import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import welcomeBanner from '@/assets/mob-app/Welcome-Banner.svg';
import backArrow from '@/assets/mob-app/back-arrow.svg';
import carousel from '@/assets/mob-app/Group 34404.png';

export default function VerifyPage() {
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    else if (e.key === "Enter") {
    e.preventDefault();
    
    if (!isVerifyDisabled) {
      handleVerify();
    }
  }
  };

  const handleResend = () => {
    // Logic

  };

  const handleVerify = () => {
    if (isVerifyDisabled) return;
    const enteredOtp = otp.join("");

    navigate('/register'); 
  };
  
  const isVerifyDisabled = otp.join("").length < 4;

  return (
    <div className="w-screen h-screen bg-white font-sans flex flex-col">
      
      <div className="relative flex-shrink-0">
        <img 
          src={welcomeBanner}
          alt="Welcome banner" 
          className="w-full h-auto"
        />
        <div className="absolute inset-0 text-white">
            <button onClick={() => navigate(-1)} className="absolute top-[56px] left-[24px] p-1">
                <img src={backArrow} alt="Back" className="w-6 h-6"/>
            </button>
            <p className="absolute top-[58px] left-[60px] text-base font-medium leading-none flex items-center h-6">Register</p>
            <img 
                src={carousel} 
                alt="Carousel progress" 
                className="absolute top-[65px] left-[298px] w-[53px] h-[6px]"
            />
            <h1 className="absolute top-[112px] left-[24px] text-[30px] font-semibold leading-tight">
              OTP Verification
            </h1>
            <p className="absolute top-[163px] left-[24px] text-sm font-normal leading-tight w-[327px]">
              Enter the OTP sent to your mobile
            </p>
        </div>
      </div>

      <main className="flex-grow p-6 flex flex-col">
        <div>
            <label className="text-xs font-normal text-black ml-2">
              Enter OTP
            </label>
            
            <div className="flex justify-between mt-2">
              {otp.map((data, index) => {
                return (
                  <input
                    className="w-16 h-16 text-center text-lg border border-[#E3E3E3] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    type="text"
                    inputmode="numeric"
                    pattern="[0-9]*"
                    name="otp"
                    maxLength="1"
                    key={index}
                    value={data}
                    onChange={e => handleChange(e.target, index)}
                    onKeyDown={e => handleKeyDown(e, index)}
                    ref={el => inputRefs.current[index] = el}
                  />
                );
              })}
            </div>
        </div>

        <p className="text-center text-sm mt-4 text-black font-normal">
          Didn’t receive OTP?{' '}
          <button onClick={handleResend} className="font-medium text-blue-600 hover:underline">
            Resend
          </button>
        </p>

        <div className="flex-grow"></div>

        <button
          onClick={handleVerify}
          disabled={isVerifyDisabled}
          className={`w-full h-14 text-white font-semibold rounded-xl transition-opacity duration-300 ${isVerifyDisabled ? 'opacity-40 cursor-not-allowed' : 'opacity-100'} bg-blue-600`}
        >
          Verify
        </button>
      </main>
    </div>
  );
}