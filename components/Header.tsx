
import React from 'react';

interface HeaderProps {
  logo: string | null;
}

const Header: React.FC<HeaderProps> = ({ logo }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center space-x-4 space-x-reverse">
        {logo ? (
          <img src={logo} alt="شعار الوكيل" className="h-12 w-12 rounded-full object-cover border-2 border-teal-500" />
        ) : (
          <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
        )}
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
          وكيل السيرة النبوية
        </h1>
      </div>
    </header>
  );
};

export default Header;
