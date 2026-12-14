// Contoh data. Nominal dan daftar merchant nanti diganti dari server.
export const TAGIHAN_DAFTAR_ULANG = {
  nama: "Daftar ulang",
  nominal: 1500000,
};

export const MERCHANT = [
  { kode: "bca", nama: "BCA Virtual Account" },
  { kode: "bni", nama: "BNI Virtual Account" },
  { kode: "mandiri", nama: "Mandiri Virtual Account" },
  { kode: "bri", nama: "BRI Virtual Account" },
];

export const TIPE_BUKTI = ["image/jpeg", "application/pdf"];
export const MAKS_BUKTI = 2 * 1024 * 1024; // 2 MB