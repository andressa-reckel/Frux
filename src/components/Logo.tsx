import React from 'react';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  showFooter?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isDark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showSubtitle = true,
  showFooter = false,
  size = 'md',
  isDark = false
}) => {
  const getScale = () => {
    switch (size) {
      case 'xs': return 'h-10';
      case 'sm': return 'h-12';
      case 'md': return 'h-16';
      case 'lg': return 'h-24';
      case 'xl': return 'h-36';
      default: return 'h-16';
    }
  };

  const mainColor = isDark ? '#F1F5F9' : '#143E1C';
  const leafColor = '#84CC16';

  return (
    <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
      {/* SVG Illustration + Lettering */}
      <svg
        viewBox="0 0 500 420"
        className={`${getScale()} w-auto fill-current transition-transform duration-300 hover:scale-105`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="fruits-and-vegetables">
          {/* Cenoura / Carrot (Orange) */}
          <path
            d="M 175 125 C 160 100, 190 90, 205 110 L 225 155 C 228 160, 218 165, 215 160 Z"
            fill="#F97316"
          />
          {/* Carrot Green Top */}
          <path
            d="M 175 110 C 165 95, 172 85, 180 95 C 182 85, 192 80, 195 95 C 197 85, 205 90, 202 105"
            fill="#84CC16"
            stroke="#84CC16"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Alface / Lettuce (Light Green back) */}
          <path
            d="M 205 115 C 200 85, 230 70, 240 85 C 250 65, 275 75, 270 95 C 285 85, 290 110, 275 120 C 265 125, 235 125, 205 115 Z"
            fill="#84CC16"
          />
          {/* Lettuce center line */}
          <path d="M 240 120 Q 242 100 240 90" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 242 105 Q 248 100 252 98" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 239 112 Q 232 108 226 106" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Maçã / Apple (Red) */}
          <path
            d="M 230 155 C 225 125, 255 120, 265 135 C 275 120, 305 125, 300 155 C 295 180, 235 180, 230 155 Z"
            fill="#EF4444"
          />
          {/* Apple Stem */}
          <path d="M 265 135 Q 267 122 272 120" stroke={mainColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Apple Leaf */}
          <path d="M 272 120 C 280 115, 285 123, 274 127 Z" fill={mainColor} />

          {/* Laranja / Orange (Yellow/Orange) */}
          <circle cx="310" cy="140" r="28" fill="#FBBF24" />
          {/* Orange Stem & Leaf */}
          <path d="M 310 112 Q 315 105 320 108" stroke={mainColor} strokeWidth="2.5" fill="none" />
          <path d="M 320 108 C 330 105, 328 115, 320 113 Z" fill={mainColor} />
        </g>

        {/* Cesta / Basket (Dark Green contour line on top of fruits) */}
        <path
          d="M 168 152 L 175 190 Q 250 162 325 190 L 332 152 M 175 190 C 180 215, 320 215, 325 190"
          stroke={mainColor}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* LOGO TYPOGRAPHY "Frux" */}
        <g id="frux-text">
          {/* 'F' in Rounded Dark Green */}
          <path
            d="M 115 305 L 115 220 C 115 200, 145 200, 145 220 L 145 235 M 115 255 L 138 255"
            stroke={mainColor}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* 'r' in Rounded Dark Green */}
          <path
            d="M 175 305 L 175 255 C 175 235, 205 235, 210 255"
            stroke={mainColor}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* 'u' in Rounded Dark Green */}
          <path
            d="M 235 250 L 235 285 C 235 305, 275 305, 275 285 L 275 250 L 275 305"
            stroke={mainColor}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* 'x' in Light Green */}
          <path
            d="M 315 250 L 365 300 M 365 250 L 315 300"
            stroke={leafColor}
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />
          {/* Leaf on top of 'x' right arm */}
          <path
            d="M 365 250 C 378 232, 385 236, 368 254 Z"
            fill={leafColor}
            stroke={leafColor}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Leaf center line */}
          <path d="M 365 250 Q 371 243 376 243" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
        </g>
      </svg>

      {/* Slogan subtitle */}
      {showSubtitle && (
        <p className={`mt-1 font-sans text-sm md:text-base font-semibold tracking-tight ${isDark ? 'text-slate-200' : 'text-[#143E1C]'}`}>
          seu box de hortifruti, <span className="text-[#84CC16]">toda semana.</span>
        </p>
      )}

      {/* Optional Slogan Footer with Delivery Truck */}
      {showFooter && (
        <div className={`mt-3 flex flex-col md:flex-row items-center gap-1.5 text-xs font-bold tracking-wider opacity-90 border-t pt-2 w-full max-w-xs md:max-w-md justify-center ${isDark ? 'text-slate-300 border-slate-800' : 'text-[#143E1C] border-green-100'}`}>
          <div className="flex items-center gap-1 text-[#84CC16]">
            {/* Delivery truck simple vector */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 8h-2V5H3v12h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h1v-5l-3-4zM8 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-2-7h-4V8h4v3.5z" />
            </svg>
            <span>FRESCO • PRÁTICO • SEMPRE COM VOCÊ</span>
          </div>
        </div>
      )}
    </div>
  );
};
