import { useState, useRef, useEffect } from 'react';

const SearchableSelect = ({ options, value, onChange, placeholder, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (option) => {
    onChange(option);
    setSearchTerm('');
    setIsOpen(false);
  };

  // 🔥 Fungsi format teks dengan Indentasi yang lebih pendek & tidak meluber
  const formatOptionText = (text, isMainBox = false) => {
    const hoverWhite = isMainBox ? '' : ' group-hover:text-white';

    // Opsi Default (Semua...)
    if (text.startsWith('-- Semua') || text.startsWith('-- Pilih')) {
      return <span className={`font-normal text-slate-700${hoverWhite}`}>{text}</span>;
    }

    // Level 3: Program Studi (Awalan "--- ") -> Indentasi sedang (pl-8)
    if (text.startsWith('--- ')) {
      return (
        <span className={`${isMainBox ? 'pl-0' : 'pl-8'} block text-gray-500 text-[13px] truncate${hoverWhite}`}>
          {text.replace('--- ', '')}
        </span>
      );
    }

    // Level 2: Fakultas (Awalan "-- ") -> Indentasi kecil (pl-4)
    if (text.startsWith('-- ')) {
      return (
        <span className={`${isMainBox ? 'pl-0' : 'pl-4'} block text-gray-700 font-medium text-[13px] truncate${hoverWhite}`}>
          {text.replace('-- ', '')}
        </span>
      );
    }

    // Level 1: Universitas / Opsi Utama
    return <span className={`block text-slate-700 text-[13px] truncate${hoverWhite}`}>{text}</span>;
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <div
        className={`w-full appearance-none border rounded-xs py-1.5 px-3 text-[13px] text-gray-700 bg-white flex justify-between items-center transition-all ${
          disabled
            ? 'cursor-not-allowed opacity-60 bg-gray-50 border-gray-300'
            : isOpen
            ? 'cursor-pointer border-[#66afe9] ring-2 ring-[#66afe9]/35'
            : 'cursor-pointer border-slate-300 hover:border-slate-400'
        }`}
        onClick={() => {
          if (!disabled) {
            setIsOpen(!isOpen);
            setSearchTerm('');
          }
        }}
      >
        <span className={`${value ? 'text-gray-700' : 'text-gray-400'} truncate pr-2`}>
          {value ? formatOptionText(value, true) : placeholder}
        </span>
        <svg className={`w-3 h-3 text-slate-500 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full top-[calc(100%+2px)] bg-white border border-slate-300 rounded-xs shadow-xl overflow-hidden">
          <div className="p-2 border-b border-slate-200 bg-white">
            <input
              type="text"
              className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-slate-700 bg-white outline-none focus:border-[#66afe9]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>

          {/* 🔥 max-w-full dan overflow-hidden mencegah dropdown melebar */}
          <ul className="max-h-[240px] overflow-y-auto overflow-x-hidden divide-y divide-slate-100">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={index}
                  className={`group px-3 py-2 text-[13px] cursor-pointer transition-colors hover:bg-[#2e7ab8] hover:text-white ${
                    value === option ? 'bg-[#e9ecef] text-slate-700' : 'text-slate-700'
                  }`}
                  onClick={() => handleSelect(option)}
                >
                  {formatOptionText(option)}
                </li>
              ))
            ) : (
              <li className="px-3 py-2.5 text-[12.5px] text-slate-500 text-center">Tidak ditemukan</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;