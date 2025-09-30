import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import welcomeBanner from '@/assets/mob-app/Welcome-Banner.svg';
import backArrow from '@/assets/mob-app/back-arrow.svg';
import carousel from '@/assets/mob-app/Group 34404 (1).png';

const FormField = React.forwardRef(({ label, name, error, ...props }, ref) => (
  <div className="mb-6">
    <label htmlFor={name} className="block text-xs font-normal text-black mb-2 font-['Poppins']">
      {label}
    </label>
    <input
      ref={ref}
      id={name}
      name={name}
      {...props}
      className={`w-full h-12 px-4 border rounded-lg text-sm font-medium focus:ring-blue-500 focus:border-blue-500 placeholder:font-normal placeholder:text-[#B0B0B0] ${error ? 'border-red-500' : 'border-[#E3E3E3]'}`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
));

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    mobile: '',
    email: '',
    firstName: '',
    lastName: '',
    gender: '',
    dob: '',
    country: '',
    state: '',
    city: '',
    referralCode: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  const formRefs = {
      mobile: useRef(null),
      email: useRef(null),
      firstName: useRef(null),
      lastName: useRef(null),
      dob: useRef(null),
      country: useRef(null),
      state: useRef(null),
      city: useRef(null),
      referralCode: useRef(null),
  };

  const fieldOrder = ['mobile', 'email', 'firstName', 'lastName', 'dob', 'country', 'state', 'city', 'referralCode'];

  useEffect(() => {
    const { mobile, email, firstName, lastName, gender, dob, country, state, city } = formData;

    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    const isValid = 
      mobileRegex.test(mobile) &&
      emailRegex.test(email) &&
      firstName.trim() !== '' &&
      lastName.trim() !== '' &&
      gender !== '' &&
      dob !== '' &&
      country !== '' &&
      state.trim() !== '' &&
      city.trim() !== '';
      
    setIsFormValid(isValid);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
        if (/^[0-9]*$/.test(value)) {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (date) => {
      setFormData(prev => ({ ...prev, dob: date }));
      if (formErrors.dob) {
        setFormErrors(prev => ({...prev, dob: ''}));
      }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
      if (!/^[6-9]\d{9}$/.test(value) && value.length > 0) {
        setFormErrors(prev => ({ ...prev, mobile: 'Please enter a valid 10-digit mobile number.' }));
      }
    } else if (name === 'email') {
      if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(value) && value.length > 0) {
        setFormErrors(prev => ({ ...prev, email: 'Please enter a valid email address.' }));
      }
    }
  };
  
  const handleKeyDown = (e, currentFieldName) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const currentIndex = fieldOrder.indexOf(currentFieldName);
      const nextFieldName = fieldOrder[currentIndex + 1];

      if (nextFieldName && formRefs[nextFieldName]?.current) {
        const nextField = formRefs[nextFieldName].current;
        let elementToFocus = nextField;

        if (nextFieldName === 'dob') {
          elementToFocus = nextField.input;
          nextField.setFocus();
        } else {
          nextField.focus();
        }
        
        elementToFocus?.scrollIntoView({ behavior: 'smooth', block: 'center' });

      } else if (!nextFieldName) {
        if(isFormValid) {
          handleNext();
        }
      }
    }
  };

  const handleNext = () => {
    if (!isFormValid) return;
    // console.log("Form data submitted:", formData);          //Remove later
    navigate('/interests');
  };

  const countries = ["India", "United States", "United Kingdom", "Canada"];

  return (
    <div className="w-screen bg-white font-sans">
      
      <header className="relative flex-shrink-0">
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
              Share details
            </h1>
            <p className="absolute top-[163px] left-[24px] text-sm font-normal leading-tight w-[327px]">
              Tell us a little something about yourself
            </p>
        </div>
      </header>

      <main className="p-6 pb-8">
        <FormField
          ref={formRefs.mobile}
          label="Mobile number"
          name="mobile" 
          placeholder="Enter mobile number" 
          value={formData.mobile} 
          onChange={handleChange} 
          onBlur={handleBlur} 
          onKeyDown={e => handleKeyDown(e, 'mobile')}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength="10"
          error={formErrors.mobile}
          autoComplete="off"
        />
        <FormField 
          ref={formRefs.email}
          label="Email" 
          name="email" 
          placeholder="Enter email" 
          value={formData.email} 
          onChange={handleChange} 
          onBlur={handleBlur} 
          onKeyDown={e => handleKeyDown(e, 'email')}
          type="email" 
          error={formErrors.email}
        />
        <FormField 
          ref={formRefs.firstName}
          label="First name" 
          name="firstName" 
          placeholder="Enter first name" 
          value={formData.firstName} 
          onChange={handleChange} 
          onKeyDown={e => handleKeyDown(e, 'firstName')}
        />
        <FormField 
          ref={formRefs.lastName}
          label="Last name" 
          name="lastName" 
          placeholder="Enter last name" 
          value={formData.lastName} 
          onChange={handleChange} 
          onKeyDown={e => handleKeyDown(e, 'lastName')}
        />

        <div className="mb-6">
          <label className="block text-xs font-normal text-black mb-2">Gender</label>
          <div className="flex items-center space-x-8 mt-2">
            <label className="flex items-center cursor-pointer">
              <input 
                type="radio" 
                name="gender" 
                value="male" 
                checked={formData.gender === 'male'} 
                onChange={handleChange} 
                className="w-5 h-5 accent-blue-600" 
              />
              <span className="ml-2 text-sm font-normal font-['Poppins']">Male</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input 
                type="radio" 
                name="gender" 
                value="female" 
                checked={formData.gender === 'female'} 
                onChange={handleChange} 
                className="w-5 h-5 accent-blue-600" 
              />
              <span className="ml-2 text-sm font-normal font-['Poppins']">Female</span>
            </label>
          </div>
        </div>

        <div className="mb-6">
            <label htmlFor="dob" className="block text-xs font-normal text-black mb-2 font-['Poppins']">Date of birth</label>
            <DatePicker
                ref={formRefs.dob}
                selected={formData.dob}
                onChange={handleDateChange}
                onKeyDown={e => handleKeyDown(e, 'dob')}
                dateFormat="dd/MM/yyyy"
                placeholderText="Select birth date"
                maxDate={new Date()}
                showYearDropdown
                dropdownMode="select"
                className="w-full h-12 px-4 border border-[#5F4B8B80] rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
            />
        </div>

        <div className="mb-6">
          <label htmlFor="country" className="block text-xs font-normal text-black mb-2">Country</label>
          <select 
            ref={formRefs.country}
            id="country" 
            name="country" 
            value={formData.country} 
            onChange={handleChange} 
            onKeyDown={e => handleKeyDown(e, 'country')}
            className="w-full h-12 px-3 border border-[#E3E3E3] rounded-lg text-sm font-normal font-['Poppins'] focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
              <option value="" disabled>Select country</option>
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        
        <FormField 
          ref={formRefs.state}
          label="State" 
          name="state" 
          placeholder="Enter state" 
          value={formData.state} 
          onChange={handleChange} 
          onKeyDown={e => handleKeyDown(e, 'state')}
        />
        <FormField 
          ref={formRefs.city}
          label="City" 
          name="city" 
          placeholder="Enter city" 
          value={formData.city} 
          onChange={handleChange} 
          onKeyDown={e => handleKeyDown(e, 'city')}
        />
        <FormField 
          ref={formRefs.referralCode}
          label="Referral code (Optional)" 
          name="referralCode" 
          placeholder="Enter referral code" 
          value={formData.referralCode} 
          onChange={handleChange} 
          onKeyDown={e => handleKeyDown(e, 'referralCode')}
        />
      </main>

      <footer className="sticky bottom-0 w-full p-6 bg-white border-t border-gray-200">
        <button
          onClick={handleNext}
          disabled={!isFormValid}
          className={`w-full h-14 text-white font-semibold rounded-xl transition-opacity duration-300 ${!isFormValid ? 'opacity-40 cursor-not-allowed' : 'opacity-100'} bg-blue-600`}
        >
          Next
        </button>
      </footer>
    </div>
  );
}


