const STYLE = {
  dibuka: { label: 'Dibuka', warna: 'bg-emerald-600' },
  belum: { label: 'Belum Dibuka', warna: 'bg-amber-500' },
  tutup: { label: 'Ditutup', warna: 'bg-red-600' },
};

// Pita di pojok kiri atas kartu. Induk harus memakai class "relative".
const BadgeStatus = ({ status }) => {
  const s = STYLE[status];
  return (
    <span
      className={`absolute top-0 left-0 px-4 py-1.5 rounded-br-xl text-xs font-bold text-white ${s.warna}`}
    >
      {s.label}
    </span>
  );
};

export default BadgeStatus;