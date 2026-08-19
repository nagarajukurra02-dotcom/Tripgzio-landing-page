import React from 'react';
import logoImg from '../assets/logo.png';

export default function TripGZIOBrandLogo({ className = "h-9", variant = "default" }) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img 
        src={logoImg} 
        alt="TripGZIO PMS Software Logo" 
        className="h-full w-auto object-contain"
      />
    </div>
  );
}
