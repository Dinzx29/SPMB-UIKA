import { useState } from 'react';

const StatCard = ({
  title,
  value,
  icon,
  theme,
  leftData,
  rightData,
  onClick,
  onLeftClick,
  onRightClick,
}) => {
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);

  // Peta warna gradien diagonal persis sesuai tampilan SIAKAD UIKA
  const themes = {
    blue: 'bg-gradient-to-br from-[#0cb4eb] via-[#27a8e0] to-[#3d94e6]',
    green: 'bg-gradient-to-br from-[#00a65a] via-[#04b162] to-[#12bd72]',
    orange: 'bg-gradient-to-br from-[#f26b3a] via-[#f5922d] to-[#f8b333]',
    pink: 'bg-gradient-to-br from-[#9c1d6b] via-[#c72950] to-[#e94d35]',
    red: 'bg-gradient-to-br from-[#9c1d6b] via-[#c72950] to-[#e94d35]',
  };

  const hasSubBox = Boolean(leftData && rightData);
  const isClickable = Boolean(onClick);

  return (
    <div
      onClick={isClickable ? () => onClick() : undefined}
      className={`relative px-4 py-3.5 rounded-lg text-white shadow-sm flex flex-col justify-between h-full min-h-[132px] transform transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg hover:brightness-105 ${
        isClickable ? 'cursor-pointer' : 'cursor-default'
      } ${themes[theme] || themes.blue}`}
    >
      {/* Bagian Atas / Tengah: Judul, Angka Utama & Ikon */}
      <div
        className={`flex justify-between gap-2.5 ${
          hasSubBox ? 'items-start' : 'flex-1 items-center'
        }`}
      >
        <div className="min-w-0">
          <h3 className="text-[12.5px] font-bold leading-snug text-white/95 truncate">
            {title}
          </h3>
          <div className="text-[28px] sm:text-[30px] font-bold leading-tight mt-0.5 tabular-nums">
            {value}
          </div>
        </div>

        <div className="bg-white/20 p-2 rounded-md shrink-0 flex items-center justify-center">
          {icon}
        </div>
      </div>

      {/* Sub-box Bawah (Rata kiri di tiap sisi dengan pembatas tengah halus) */}
      {hasSubBox && (
        <div className="mt-2.5">
          <div className="bg-black/15 rounded-md flex items-stretch overflow-hidden divide-x divide-white/25">
            {/* Frame Kiri */}
            <div
              onClick={(e) => {
                if (onLeftClick) {
                  e.stopPropagation();
                  onLeftClick();
                }
              }}
              onMouseEnter={() => setHoverLeft(true)}
              onMouseLeave={() => setHoverLeft(false)}
              className={`flex-1 px-2.5 py-1.5 flex justify-between items-center transition-all duration-200 cursor-pointer min-w-0 ${
                hoverLeft ? 'bg-black/20' : 'hover:bg-black/10'
              }`}
            >
              <div className="flex flex-col items-start justify-center min-w-0">
                <span className="text-[13.5px] font-bold leading-tight tabular-nums">
                  {leftData.value}
                </span>
                <span
                  className="text-[10px] text-white/90 leading-tight truncate max-w-full"
                  title={leftData.label}
                >
                  {leftData.label}
                </span>
              </div>

              <div
                className={`flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${
                  hoverLeft
                    ? 'opacity-100 translate-x-0 w-3.5 ml-1'
                    : 'opacity-0 -translate-x-2 w-0 overflow-hidden'
                }`}
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Frame Kanan */}
            <div
              onClick={(e) => {
                if (onRightClick) {
                  e.stopPropagation();
                  onRightClick();
                }
              }}
              onMouseEnter={() => setHoverRight(true)}
              onMouseLeave={() => setHoverRight(false)}
              className={`flex-1 px-2.5 py-1.5 flex justify-between items-center transition-all duration-200 cursor-pointer min-w-0 ${
                hoverRight ? 'bg-black/20' : 'hover:bg-black/10'
              }`}
            >
              <div className="flex flex-col items-start justify-center min-w-0">
                <span className="text-[13.5px] font-bold leading-tight tabular-nums">
                  {rightData.value}
                </span>
                <span
                  className="text-[10px] text-white/90 leading-tight truncate max-w-full"
                  title={rightData.label}
                >
                  {rightData.label}
                </span>
              </div>

              <div
                className={`flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${
                  hoverRight
                    ? 'opacity-100 translate-x-0 w-3.5 ml-1'
                    : 'opacity-0 -translate-x-2 w-0 overflow-hidden'
                }`}
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatCard;
