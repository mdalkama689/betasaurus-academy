import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  // FIX: Add onClick prop to allow handling clicks on the card, used for modals.
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-800 border border-slate-700 rounded-lg shadow-lg p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;