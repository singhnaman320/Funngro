import React from 'react';
import { AndroidIcon, AppleIcon } from '../icons/StoreIcons';
import { headerData } from '../../data/siteContent';

const Header = () => {
  return (
    <header className="bg-[#041126] px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={headerData.logo.src}
            loading="lazy"
            alt={headerData.logo.alt}
            className="h-12 w-auto navbar1_logo"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-10">
          {headerData.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={`${link.label} section link`}
              className={`${link.isActive ? 'text-green-400 hover:text-green-300' : 'text-white hover:text-green-400'} transition-colors text-lg font-medium`}
            >
              {link.label}
            </a>
          ))}
          
          {/* App Store Icons */}
          <div className="flex items-center space-x-3 ml-6">
            <div className="w-10 h-10 bg-[#041126] rounded-full flex items-center justify-center text-white">
              <AndroidIcon className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 bg-[#041126] rounded-full flex items-center justify-center text-white">
              <AppleIcon className="w-5 h-5" />
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-5">
          {headerData.actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className={`${
                action.variant === 'primary'
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-white text-[#041126] hover:bg-gray-100'
              } px-6 py-3 rounded-full font-semibold text-lg transition-colors flex items-center space-x-2`}
            >
              <span>{action.label}</span>
              <span>→</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
