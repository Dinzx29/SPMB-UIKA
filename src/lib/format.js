export const formatRupiah = (n) =>
  n === 0 ? 'Gratis' : `Rp. ${n.toLocaleString('id-ID')}`;

export const formatTanggal = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });