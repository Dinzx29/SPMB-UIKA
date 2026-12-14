const KUNCI_DRAFT = "pmb-pendaftaran-v1";
const KUNCI_AKUN = "pmb-akun-pendaftar-v1";

const baca = (kunci, awal, storage = localStorage) => {
  try {
    const simpan = storage.getItem(kunci);
    return simpan ? JSON.parse(simpan) : awal;
  } catch {
    return awal;
  }
};

const tulis = (kunci, nilai, storage = localStorage) =>
  storage.setItem(kunci, JSON.stringify(nilai));

const normEmail = (e) => (e ?? "").trim().toLowerCase();

// Tahap: 1 pilih jalur, 2 isi formulir, 3 pembayaran (akun dibuat), 4 unggah & seleksi
// Draft disimpan di sessionStorage agar tiap tab publik baru mulai bersih tanpa sisa isian tab lain
export const bacaDraft = () => baca(KUNCI_DRAFT, null, sessionStorage);

export const simpanDraft = (data) => {
  const nextDraft = { ...bacaDraft(), ...data };
  tulis(KUNCI_DRAFT, nextDraft, sessionStorage);

  // Jika sedang login sebagai camaba, ikut perbarui snapshot akun di localStorage
  if (nextDraft?.idPendaftar) {
    const akun = baca(KUNCI_AKUN, []);
    const idx = akun.findIndex((a) => a.id === nextDraft.idPendaftar);
    if (idx !== -1) {
      akun[idx] = { ...akun[idx], draftSnapshot: nextDraft };
      tulis(KUNCI_AKUN, akun);
    }
  }
  return nextDraft;
};

// PIN dari tanggal lahir format yyyy-mm-dd, hasilnya ddmmyy
const buatPinDariTanggalLahir = (tanggalLahir) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggalLahir ?? "")) return null;
  const [y, m, d] = tanggalLahir.split("-");
  return d + m + y.slice(2);
};

const buatIdPendaftar = () => {
  const d = new Date();
  const tanggal =
    String(d.getFullYear()).slice(2) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");
  const acak = String(Math.floor(100000 + Math.random() * 900000));
  return tanggal + acak;
};

// Simulasi pengiriman. Nanti diganti API WhatsApp dan layanan email.
const kirimNotifikasi = ({ hp, email, id, pin }) => {
  console.log(`[WA ke ${hp}] ID Pendaftar: ${id}, PIN: ${pin}`);
  console.log(`[Email ke ${email}] ID Pendaftar: ${id}, PIN: ${pin}`);
};

// Dipanggil saat pembayaran berhasil
export const aktivasiAkun = () => {
  const draft = bacaDraft();
  if (!draft?.formulir) return { ok: false, pesan: "Isi formulir terlebih dahulu." };

  const pin = buatPinDariTanggalLahir(draft.formulir.tanggalLahir);
  if (!pin) {
    return { ok: false, pesan: "Tanggal lahir belum valid. Lengkapi formulir terlebih dahulu." };
  }

  const akun = baca(KUNCI_AKUN, []);
  const sudahAda = akun.find((a) => a.email === draft.email && a.id);
  if (sudahAda) {
    return { ok: true, id: sudahAda.id, pin: sudahAda.pin, sudahAda: true };
  }

  // Buang akun lama yang belum punya id
  const bersih = akun.filter((a) => a.email !== draft.email);

  const id = buatIdPendaftar();
  const tanggalDaftar = new Date().toLocaleString("sv-SE");
  const updatedDraft = simpanDraft({ tahap: 3, idPendaftar: id, tanggalDaftar });

  tulis(KUNCI_AKUN, [
    ...bersih,
    {
      id,
      email: draft.email,
      pin,
      nama: draft.formulir.nama,
      jalurId: draft.jalurId,
      draftSnapshot: updatedDraft,
    },
  ]);
  kirimNotifikasi({ hp: draft.formulir.hp, email: draft.email, id, pin });

  return { ok: true, id, pin };
};

// Dipakai saat Masuk
export const loginDenganPin = (id, pin) => {
  const akun = baca(KUNCI_AKUN, []);
  const cocok = akun.find((a) => a.id === id && a.pin === pin);
  if (!cocok) return { ok: false, pesan: "ID Pendaftar atau PIN salah." };

  if (cocok.draftSnapshot) {
    tulis(KUNCI_DRAFT, cocok.draftSnapshot, sessionStorage);
  }

  return {
    ok: true,
    user: {
      id: cocok.id,
      email: cocok.email,
      nama: cocok.nama ?? cocok.email,
      role: "camaba",
    },
  };
};

// Dipakai di fitur Lupa ID / PIN. Mengembalikan daftar jalur yang terkait email.
export const cariAkunByEmail = (email) => {
  const akun = baca(KUNCI_AKUN, []);
  const cocok = akun.filter((a) => a.id && normEmail(a.email) === normEmail(email));
  if (cocok.length === 0) return { ok: false };

  const draft = bacaDraft();
  const daftar = cocok.map((a) => ({
    id: a.id,
    email: a.email,
    // Akun lama belum punya jalurId, jadi ambil dari draft jika emailnya sama
    jalurId:
      a.jalurId ??
      (normEmail(draft?.email) === normEmail(a.email) ? draft?.jalurId : null),
  }));

  return { ok: true, daftar };
};

// Mengirim ID dan PIN ke email untuk jalur yang dipilih
export const kirimIdPin = (email, jalurId) => {
  const hasil = cariAkunByEmail(email);
  if (!hasil.ok) return { ok: false, pesan: "Email tidak ditemukan." };

  const pilihan = hasil.daftar.find((d) => d.jalurId === jalurId);
  if (!pilihan) return { ok: false, pesan: "Jalur yang dipilih tidak sesuai." };

  const akun = baca(KUNCI_AKUN, []).find((a) => a.id === pilihan.id);
  // Simulasi pengiriman email. Nanti diganti layanan email sungguhan.
  console.log(`[Email ke ${akun.email}] ID Pendaftar: ${akun.id}, PIN: ${akun.pin}`);

  return { ok: true, email: akun.email };
};