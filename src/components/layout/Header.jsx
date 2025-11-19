import React, { useState } from 'react';
import { AndroidIcon, AppleIcon } from '../icons/StoreIcons';
import { headerData } from '../../data/siteContent';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-[#041126] px-6 py-5 sticky top-0 z-50 shadow-[0_6px_25px_rgba(0,0,0,0.25)]">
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

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center space-x-5">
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

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white"
          >
            <span className="sr-only">Open menu</span>
            <span className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-transform ${
                  menuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              ></span>
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-opacity ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              ></span>
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-transform ${
                  menuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              ></span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#041126]/95 backdrop-blur px-6 py-8 md:hidden">
          <div className="flex items-center justify-between mb-8">
            <img
              src={headerData.logo.src}
              alt={headerData.logo.alt}
              className="h-10 w-auto"
              loading="lazy"
            />
            <button
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-white/15 text-white"
            >
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-4 text-lg">
            {headerData.navLinks.map((link) => (
              <a
                key={`mobile-${link.label}`}
                href={link.href}
                onClick={closeMenu}
                className={`${link.isActive ? 'text-green-400' : 'text-white'} py-2 border-b border-white/10`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex items-center gap-4">
            <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-white">
              <AndroidIcon className="w-5 h-5" />
              Android
            </button>
            <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-white">
              <AppleIcon className="w-5 h-5" />
              iOS
            </button>
          </div>
          <div className="mt-8 flex flex-col gap-4">
            {headerData.actions.map((action) => (
              <a
                key={`mobile-action-${action.label}`}
                href={action.href}
                onClick={closeMenu}
                className={`w-full text-center rounded-full px-6 py-3 font-semibold text-lg ${
                  action.variant === 'primary'
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-[#041126]'
                }`}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
