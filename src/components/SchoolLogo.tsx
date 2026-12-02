import React, { useState } from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ className = '', size = 'lg' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dimensions =
    size === 'sm' ? 'w-11 h-12' : size === 'md' ? 'w-16 h-18' : 'w-24 h-28 sm:w-28 sm:h-32';

  if (imgFailed) {
    return (
      <div
        className={`${dimensions} ${className} rounded-xl bg-emerald-900 text-amber-300 flex flex-col items-center justify-center text-center p-2 border border-emerald-700`}
        role="img"
        aria-label="Logo SMAN 1 Balai Riam"
      >
        <span className="font-display font-bold text-xs leading-tight">SMAN 1</span>
        <span className="font-display font-bold text-[10px] text-white leading-tight mt-0.5">
          BALAI RIAM
        </span>
      </div>
    );
  }

  return (
    <img
      src="/src/assets/images/logo_sman1_balairiam.png"
      alt="Logo Resmi SMAN 1 Balai Riam"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${dimensions} object-contain drop-shadow-sm select-none ${className}`}
    />
  );
};
