import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-md p-4 flex items-center space-x-3 flex-shrink-0">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
          <rect x="14" y="15" width="8" height="6" rx="2" ry="2"></rect>
          <rect x="2" y="3" width="8" height="6" rx="2" ry="2"></rect>
          <path d="M6 9v6"></path>
          <path d="M18 15v-3a3 3 0 0 0-3-3H9"></path>
      </svg>
      <h1 className="text-xl font-bold text-indigo-400 tracking-wide">Live Flowchart Creator</h1>
    </header>
  );
};

export default Header;
