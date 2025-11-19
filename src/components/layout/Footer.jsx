import React from 'react';
import { footerData } from '../../data/siteContent';

const socialIconMap = {
  facebook: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15 8H13C12.448 8 12 8.448 12 9V11H15L14.5 14H12V22H9V14H7V11H9V8.5C9 6.567 10.567 5 12.5 5H15V8Z"
        fill="currentColor"
      />
    </svg>
  ),
  youtube: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21.6 7.2C21.36 6.3 20.64 5.58 19.74 5.34C18.12 4.9 12 4.9 12 4.9C12 4.9 5.88 4.9 4.26 5.34C3.36 5.58 2.64 6.3 2.4 7.2C1.98 8.82 1.98 12 1.98 12C1.98 12 1.98 15.18 2.4 16.8C2.64 17.7 3.36 18.42 4.26 18.66C5.88 19.1 12 19.1 12 19.1C12 19.1 18.12 19.1 19.74 18.66C20.64 18.42 21.36 17.7 21.6 16.8C22.02 15.18 22.02 12 22.02 12C22.02 12 22.02 8.82 21.6 7.2ZM10.2 15.3V8.7L15.6 12L10.2 15.3Z"
        fill="currentColor"
      />
    </svg>
  ),
  instagram: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.5 3H7.5C5.01472 3 3 5.01472 3 7.5V16.5C3 18.9853 5.01472 21 7.5 21H16.5C18.9853 21 21 18.9853 21 16.5V7.5C21 5.01472 18.9853 3 16.5 3ZM12 16.5C9.51472 16.5 7.5 14.4853 7.5 12C7.5 9.51472 9.51472 7.5 12 7.5C14.4853 7.5 16.5 9.51472 16.5 12C16.5 14.4853 14.4853 16.5 12 16.5ZM17.25 8.25C16.8358 8.25 16.5 7.91421 16.5 7.5C16.5 7.08579 16.8358 6.75 17.25 6.75C17.6642 6.75 18 7.08579 18 7.5C18 7.91421 17.6642 8.25 17.25 8.25Z"
        fill="currentColor"
      />
    </svg>
  ),
  discord: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20.317 4.3698C18.991 3.7478 17.574 3.3268 16.11 3.1328C15.979 3.3548 15.83 3.6678 15.741 3.9108C14.212 3.6868 12.693 3.6868 11.163 3.9108C11.074 3.6678 10.925 3.3548 10.794 3.1328C9.32996 3.3268 7.91296 3.7488 6.58696 4.3698C3.73796 8.7288 2.89796 12.9638 3.25696 17.1378C5.09296 18.5468 6.86896 19.3558 8.62796 19.8698C9.05696 19.2718 9.43896 18.6408 9.76596 17.9808C9.17996 17.7608 8.61996 17.4868 8.08896 17.1608C8.22896 17.0558 8.36896 16.9498 8.50196 16.8358C10.279 17.6798 12.202 18.1058 14.126 18.1058C16.05 18.1058 17.973 17.6798 19.75 16.8358C19.884 16.9488 20.024 17.0558 20.164 17.1608C19.632 17.4868 19.072 17.7608 18.486 17.9818C18.814 18.6408 19.195 19.2728 19.625 19.8698C21.384 19.3568 23.159 18.5468 24 17.1378C24.374 12.6058 23.09 8.4048 20.317 4.3698Z"
        fill="currentColor"
      />
    </svg>
  ),
  linkedin: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M6.5 3C5.119 3 4 4.11929 4 5.5C4 6.88071 5.119 8 6.5 8C7.88071 8 9 6.88071 9 5.5C9 4.11929 7.88071 3 6.5 3Z"
        fill="currentColor"
      />
      <path
        d="M4 9.5H9V21H4V9.5ZM15 9.5C12.5147 9.5 11 11.0147 11 13.5V21H16V14.5C16 13.3954 16.8954 12.5 18 12.5C19.1046 12.5 20 13.3954 20 14.5V21H24V13C24 10.2386 21.7614 8 19 8C17.511 8 16.169 8.661 15.25 9.714L15 10V9.5H15Z"
        fill="currentColor"
      />
    </svg>
  )
};

const Footer = () => {
  const { logo, navLinks, mission, downloadBadges, socialLinks, copyright } = footerData;
  const [copyrightPrefix, copyrightSuffix] = copyright.split('FUNNGRO');
  const mobileNavSplitIndex = Math.ceil(navLinks.length / 2);

  return (
    <footer className="bg-[#1f2e40] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-8 sm:space-y-10">
        <div className="flex justify-center">
          <img
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className="h-16 sm:h-24 w-auto"
          />
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-4xl border-y border-white/20 py-4">
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base text-white/85">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <p className="text-sm sm:text-base text-white/80 leading-relaxed">{mission}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-base font-semibold text-white">
          <span className="text-lg">Download App</span>
          {downloadBadges.map((badge) => (
            <a
              key={badge.label}
              href="#"
              className="inline-flex items-center justify-center"
              aria-label={badge.label}
            >
              <img src={badge.src} alt={badge.label} loading="lazy" className="h-10 sm:h-12" />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-9 text-white/80 text-lg sm:text-xl">
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-white transition-colors" aria-label={item.label}>
              {socialIconMap[item.icon]}
            </a>
          ))}
        </div>

        <p className="text-sm sm:text-base text-white/80">
          {copyrightPrefix}
          <span className="text-green-400">FUNNGRO</span>
          {copyrightSuffix}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
