import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

const ShinyText: React.FC<ShinyTextProps> = ({ text, disabled = false, speed = 5, className = '' }) => {
  return (
    <div
      className={`bg-clip-text inline-block ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(181, 181, 181, 0.64) 40%, rgba(255, 255, 255, 1) 50%, rgba(181, 181, 181, 0.64) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        animation: disabled ? 'none' : `shine ${speed}s linear infinite`,
        WebkitTextFillColor: 'transparent',
      }}
    >
      {text}
    </div>
  );
};

export default ShinyText;