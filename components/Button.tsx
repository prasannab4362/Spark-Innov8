import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ to, onClick, variant = 'primary', children, className = '' }) => {
  const baseClasses = "inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105";
  
  const variants = {
    primary: "bg-teal-500 text-navy-900 hover:bg-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.3)]",
    secondary: "bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]",
    outline: "border-2 border-white/20 text-white hover:bg-white/10",
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
        <ArrowRight className="w-5 h-5" />
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
      <ArrowRight className="w-5 h-5" />
    </button>
  );
};

export default Button;