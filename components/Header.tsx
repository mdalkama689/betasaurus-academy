import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 p-4 flex justify-between items-center sticky top-0 z-10">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-sky-400">Betasaurus Academy</h1>
        <p className="text-xs md:text-sm text-slate-400">Digital Marketing with AI</p>
      </div>
      <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center border-2 border-sky-500">
        <span className="text-lg font-bold text-sky-400">S</span>
      </div>
    </header>
  );
};

export default Header;
