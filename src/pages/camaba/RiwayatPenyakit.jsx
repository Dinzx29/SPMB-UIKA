import { useState } from "react";
import { useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import FieldForm from "../../components/formulir/FieldForm";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";

const KOSONG = {
  golonganDarah: "",
  rhesus: "",
  alergi: "",
  rincianAlergi: "",
  penyakitKronis: "",
  jenisPenyakitKronis: "",
  riwayatOperasi: "",
  rincianOperasi: "",
  rawatInap: "",
  penyakitKeturunan: "",
  namaKontak: "",
  hubunganKontak: "",
  teleponKontak: "",
};

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

const YA_TIDAK = ["Ya", "Tidak"];

export default function RiwayatPenyakit() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const [form, setForm] = useState({ ...KOSONG, ...(draft?.riwayatPenyakit ?? {}) });
  const [errors, setErrors] = useState({});

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const simpan = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.golonganDarah) err.golonganDarah = "Pilih golongan darah.";
    if (!form.rhesus) err.rhesus = "Pilih rhesus.";
    if (!form.alergi) err.alergi = "Pilih status alergi.";
    if (form.alergi === "Ya" && !form.rincianAlergi.trim()) err.rincianAlergi = "Sebutkan jenis alergi.";
    if (!form.penyakitKronis) err.penyakitKronis = "Pilih status penyakit kronis.";
    if (form.penyakitKronis === "Ya" && !form.jenisPenyakitKronis.trim())
      err.jenisPenyakitKronis = "Sebutkan jenis penyakit kronis.";
    if (!form.riwayatOperasi) err.riwayatOperasi = "Pilih riwayat operasi.";
    if (form.riwayatOperasi === "Ya" && !form.rincianOperasi.trim())
      err.rincianOperasi = "Sebutkan jenis operasi.";
    if (!form.rawatInap) err.rawatInap = "Pilih riwayat rawat inap.";
    if (!form.namaKontak.trim()) err.namaKontak = "Nama kontak darurat wajib diisi.";
    if (!form.hubunganKontak.trim()) err.hubunganKontak = "Pilih hubungan kontak.";
    if (!/^0\d{9,12}$/.test(form.teleponKontak)) err.teleponKontak = "Nomor telepon harus diawali 0, 10 sampai 13 digit.";
    setErrors(err);

    if (Object.keys(err).length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    simpanDraft({ riwayatPenyakit: form });
    navigate("/camaba/berkas-administrasi");
  };

  return (
    <KerangkaFormulir sidebarAktif={1} tanpaStepper judul="Riwayat Penyakit">
      <form onSubmit={simpan} noValidate className="space-y-5">
        {/* Data umum */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase mb-4">Data kesehatan</h3>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FieldForm label="Golongan darah" wajib error={errors.golonganDarah}>
              <select name="golonganDarah" value={form.golonganDarah} onChange={ubah} className={kelasInput(errors.golonganDarah)}>
                <option value="">Pilih golongan darah</option>
                {["A", "B", "AB", "O"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </FieldForm>
            <FieldForm label="Rhesus" wajib error={errors.rhesus}>
              <select name="rhesus" value={form.rhesus} onChange={ubah} className={kelasInput(errors.rhesus)}>
                <option value="">Pilih rhesus</option>
                {["+", "-", "Tidak tahu"].map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </FieldForm>
            <FieldForm label="Memiliki alergi?" wajib error={errors.alergi}>
              <select name="alergi" value={form.alergi} onChange={ubah} className={kelasInput(errors.alergi)}>
                <option value="">Pilih</option>
                {YA_TIDAK.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </FieldForm>
            {form.alergi === "Ya" && (
              <FieldForm label="Jenis alergi" wajib error={errors.rincianAlergi}>
                <input name="rincianAlergi" value={form.rincianAlergi} onChange={ubah} placeholder="Contoh: obat, makanan, debu" className={kelasInput(errors.rincianAlergi)} />
              </FieldForm>
            )}
          </div>
        </div>

        {/* Riwayat penyakit */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase mb-4">Riwayat penyakit</h3>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FieldForm label="Memiliki penyakit kronis?" wajib error={errors.penyakitKronis}>
              <select name="penyakitKronis" value={form.penyakitKronis} onChange={ubah} className={kelasInput(errors.penyakitKronis)}>
                <option value="">Pilih</option>
                {YA_TIDAK.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </FieldForm>
            {form.penyakitKronis === "Ya" && (
              <FieldForm label="Jenis penyakit kronis" wajib error={errors.jenisPenyakitKronis}>
                <input name="jenisPenyakitKronis" value={form.jenisPenyakitKronis} onChange={ubah} placeholder="Contoh: asma, diabetes" className={kelasInput(errors.jenisPenyakitKronis)} />
              </FieldForm>
            )}
            <FieldForm label="Pernah operasi?" wajib error={errors.riwayatOperasi}>
              <select name="riwayatOperasi" value={form.riwayatOperasi} onChange={ubah} className={kelasInput(errors.riwayatOperasi)}>
                <option value="">Pilih</option>
                {YA_TIDAK.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </FieldForm>
            {form.riwayatOperasi === "Ya" && (
              <FieldForm label="Jenis operasi" wajib error={errors.rincianOperasi}>
                <input name="rincianOperasi" value={form.rincianOperasi} onChange={ubah} placeholder="Isi jenis operasi" className={kelasInput(errors.rincianOperasi)} />
              </FieldForm>
            )}
            <FieldForm label="Rawat inap dalam 5 tahun terakhir?" wajib error={errors.rawatInap}>
              <select name="rawatInap" value={form.rawatInap} onChange={ubah} className={kelasInput(errors.rawatInap)}>
                <option value="">Pilih</option>
                {YA_TIDAK.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </FieldForm>
            <FieldForm label="Riwayat penyakit keturunan" keterangan="Contoh: diabetes, hipertensi, jantung. Kosongkan jika tidak ada." error={errors.penyakitKeturunan}>
              <input name="penyakitKeturunan" value={form.penyakitKeturunan} onChange={ubah} placeholder="Isi jika ada" className={kelasInput()} />
            </FieldForm>
          </div>
        </div>

        {/* Kontak darurat */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase mb-4">Kontak darurat</h3>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <FieldForm label="Nama kontak" wajib error={errors.namaKontak}>
              <input name="namaKontak" value={form.namaKontak} onChange={ubah} placeholder="Isi nama lengkap" className={kelasInput(errors.namaKontak)} />
            </FieldForm>
            <FieldForm label="Hubungan" wajib error={errors.hubunganKontak}>
              <select name="hubunganKontak" value={form.hubunganKontak} onChange={ubah} className={kelasInput(errors.hubunganKontak)}>
                <option value="">Pilih hubungan</option>
                {["Orang tua", "Saudara", "Wali", "Lainnya"].map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </FieldForm>
            <FieldForm label="No. telepon" wajib error={errors.teleponKontak}>
              <input name="teleponKontak" inputMode="numeric" value={form.teleponKontak} onChange={ubah} placeholder="Contoh: 0812xxxxxxxx" className={kelasInput(errors.teleponKontak)} />
            </FieldForm>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/camaba/pilihan-prodi")}
            className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
          >
            ← Sebelumnya: Pilihan Prodi
          </button>
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Simpan &amp; lanjut: Berkas Administrasi →
          </button>
        </div>
      </form>
    </KerangkaFormulir>
  );
}