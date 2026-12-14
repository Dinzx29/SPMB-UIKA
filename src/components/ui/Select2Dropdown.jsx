import { useState, useMemo, useRef, useEffect } from 'react';

/** Komponen UI: Dropdown Select2 Searchable bergaya SIAKAD (untuk Jalur, Prodi, Unit, dll.) */
const Select2Dropdown = ({
  value,
  options = [],
  onChange,
  placeholder = '',
  emptyText = 'No Results Found',
  buttonClassName = '',
  hasError = false,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const normalizedOptions = useMemo(
    () =>
      (options || []).map((opt) =>
        typeof opt === 'string'
          ? { value: opt, label: opt, indent: 0 }
          : { value: opt.value, label: opt.label, indent: opt.indent || 0 }
      ),
    [options]
  );

  const selectedOption = useMemo(
    () => normalizedOptions.find((opt) => opt.value === value),
    [normalizedOptions, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [normalizedOptions, query]);

  const displayLabel =
    selectedOption !== undefined
      ? selectedOption.label
      : value === ''
      ? placeholder
      : placeholder || normalizedOptions[0]?.label || '';

  return (
    <div ref={wrapRef} className="relative w-full min-w-0">
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          if (!isOpen && wrapRef.current && typeof window !== 'undefined') {
            const rect = wrapRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            setOpenUpward(spaceBelow < 290 && rect.top > 260);
          }
          setIsOpen((prev) => !prev);
          setQuery('');
        }}
        className={`w-full min-w-0 overflow-hidden h-[34px] px-3 rounded-xs text-[13px] flex items-center justify-between gap-2 transition-all outline-none border ${
          disabled
            ? 'cursor-not-allowed bg-[#eeeeee] border-[#cccccc] text-[#555555]'
            : hasError
            ? 'cursor-pointer bg-white border-red-400 ring-1 ring-red-200 text-slate-700'
            : isOpen
            ? 'cursor-pointer bg-white border-[#66afe9] ring-2 ring-[#66afe9]/35 text-slate-700'
            : 'cursor-pointer bg-white border-slate-300 hover:border-slate-400 text-slate-700'
        } ${buttonClassName}`}
      >
        <span className="flex-1 min-w-0 truncate text-left min-h-[18px]">{displayLabel}</span>
        <svg
          className={`w-3 h-3 text-slate-500 shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`absolute left-0 right-0 ${
            openUpward ? 'bottom-[calc(100%+2px)]' : 'top-[calc(100%+2px)]'
          } bg-white border border-slate-300 rounded-xs shadow-xl z-50 overflow-hidden`}
        >
          <div className="p-2 border-b border-slate-200 bg-white">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full h-[32px] px-2.5 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#66afe9]"
            />
          </div>
          <ul className="max-h-[240px] overflow-y-auto divide-y divide-slate-100">
            {filtered.length > 0 ? (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                const indentClass =
                  opt.indent === 2 ? 'pl-8 pr-3' : opt.indent === 1 ? 'pl-5 pr-3' : 'px-3';
                return (
                  <li key={`${opt.value}-${opt.label}`}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(opt.value);
                        setIsOpen(false);
                        setQuery('');
                      }}
                      className={`w-full text-left ${indentClass} py-2 text-[13px] cursor-pointer transition-colors block truncate ${
                        isSelected
                          ? 'bg-[#e9ecef] text-slate-700 hover:bg-[#2e7ab8] hover:text-white'
                          : 'text-slate-700 hover:bg-[#2e7ab8] hover:text-white'
                      }`}
                    >
                      {opt.label || '\u00A0'}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-2 text-[13px] text-slate-600 text-left">
                {emptyText}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Select2Dropdown;

