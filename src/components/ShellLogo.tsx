import React from 'react';

interface ShellLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const ShellLogo: React.FC<ShellLogoProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const sizeMap = {
    sm: { icon: 28, text: 'text-lg tracking-wider' },
    md: { icon: 34, text: 'text-xl tracking-wider font-extrabold' },
    lg: { icon: 44, text: 'text-2xl tracking-widest font-extrabold' },
  };

  const { icon, text } = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Shell Pecten Scallop Emblem */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 select-none"
      >
        {/* Red Scalloped Shell Outer Outline */}
        <path
          d="M50 4 
             C63 4 75 11 83 23 
             C89 32 92 42 91 53 
             C90 67 80 81 68 88 
             C63 91 58 92 53 92 
             L53 96 
             L47 96 
             L47 92 
             C42 92 37 91 32 88 
             C20 81 10 67 9 53 
             C8 42 11 32 17 23 
             C25 11 37 4 50 4 Z"
          fill="#DD1D21"
        />
        {/* Inner Yellow Ribs Base */}
        <path
          d="M50 11 
             C60 11 70 17 76 27 
             C81 35 83 43 82 52 
             C81 63 73 74 63 80 
             C59 82 55 83 50 83 
             C45 83 41 82 37 80 
             C27 74 19 63 18 52 
             C17 43 19 35 24 27 
             C30 17 40 11 50 11 Z"
          fill="#FFD100"
        />
        {/* Red Fluted Rib Separators of the Scallop */}
        <path
          d="M50 20 L50 78 M40 23 L44 76 M60 23 L56 76 M31 29 L39 74 M69 29 L61 74 M24 39 L35 70 M76 39 L65 70 M20 52 L32 66 M80 52 L68 66"
          stroke="#DD1D21"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Bottom Base Red Bar */}
        <path
          d="M42 87 L58 87 L55 93 L45 93 Z"
          fill="#DD1D21"
        />
      </svg>

      {/* Bold Red Shell Wordmark */}
      {showWordmark && (
        <span
          className={`font-black uppercase text-[#DD1D21] ${text} font-sans leading-none`}
          style={{ letterSpacing: '0.06em' }}
        >
          SHELL
        </span>
      )}
    </div>
  );
};
