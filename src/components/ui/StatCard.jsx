import { useState } from 'react';

const StatCard = ({ title, value, icon, theme, leftData, rightData }) => {
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);

  // Peta warna gradien berdasarkan tema persis sesuai tampilan Siakad UIKA
  const themes = {
    blue: 'bg-gradient-to-br from-[#00c0ef] to-[#009abf]',
    green: 'bg-gradient-to-br from-[#00a65a] to-[#008d4c]',
    orange: 'bg-gradient-to-br from-[#f39c12] to-[#e08e0b]',
    pink: 'bg-gradient-to-br from-[#dd4b39] to-[#d73925]',
    red: 'bg-gradient-to-br from-[#dd4b39] to-[#d73925]',
  };

  return (
    // Kartu utama dengan animasi naik (lift up hover -translate-y-2 & shadow-xl)
    <div className={`relative p-4 sm:p-5 rounded-md text-white shadow-xs flex flex-col justify-between h-full min-h-[175px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:brightness-105 cursor-pointer ${themes[theme] || themes.blue}`}>
      
      {/* Bagian Atas: Judul & Ikon */}
      <div className="flex justify-between items-start gap-3 mb-1">
        <h3 className="text-[14px] font-bold leading-snug flex-1">
          {title}
        </h3>
        <div className="bg-white/20 p-2 rounded-lg shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      </div>

      {/* Angka Utama */}
      <div className="text-[36px] sm:text-[40px] font-bold leading-none my-2.5">
        {value}
      </div>

      {/* Sub-box Bawah (Container terpadu dengan divider garis tengah sesuai gambar) */}
      {leftData && rightData ? (
        <div className="mt-auto pt-2">
          <div className="bg-black/15 rounded flex items-stretch overflow-hidden divide-x divide-white/20">
            
            {/* Frame Kiri */}
            <div 
              onMouseEnter={() => setHoverLeft(true)}
              onMouseLeave={() => setHoverLeft(false)}
              className={`flex-1 p-2 flex justify-between items-center transition-all duration-200 cursor-pointer ${
                hoverLeft ? 'bg-black/25' : 'hover:bg-black/10'
              }`}
            >
              <div className="flex flex-col items-center justify-center flex-1">
                <span className="text-[16px] font-bold leading-none mb-1">{leftData.value}</span>
                <span className="text-[10px] text-white/90 leading-tight text-center truncate max-w-[95px]" title={leftData.label}>
                  {leftData.label}
                </span>
              </div>

              {/* Ikon Panah Muncul Saat Kursor Mengarah ke Kiri */}
              <div className={`flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${
                hoverLeft ? 'opacity-100 translate-x-0 w-4 ml-1' : 'opacity-0 -translate-x-2 w-0 overflow-hidden'
              }`}>
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Frame Kanan */}
            <div 
              onMouseEnter={() => setHoverRight(true)}
              onMouseLeave={() => setHoverRight(false)}
              className={`flex-1 p-2 flex justify-between items-center transition-all duration-200 cursor-pointer ${
                hoverRight ? 'bg-black/25' : 'hover:bg-black/10'
              }`}
            >
              <div className="flex flex-col items-center justify-center flex-1">
                <span className="text-[16px] font-bold leading-none mb-1">{rightData.value}</span>
                <span className="text-[10px] text-white/90 leading-tight text-center truncate max-w-[95px]" title={rightData.label}>
                  {rightData.label}
                </span>
              </div>

              {/* Ikon Panah Muncul Saat Kursor Mengarah ke Kanan */}
              <div className={`flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${
                hoverRight ? 'opacity-100 translate-x-0 w-4 ml-1' : 'opacity-0 -translate-x-2 w-0 overflow-hidden'
              }`}>
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="h-[46px]"></div>
      )}
      
    </div>
  );
};

export default StatCard;
