const StatusJalur = ({ prodi }) => {
  if (prodi.status === 'dibuka') {
    return (
      <p className="text-sm font-medium text-emerald-700">
        Pendaftaran dibuka sampai {prodi.tutup}
      </p>
    );
  }

  if (prodi.status === 'belum') {
    return (
      <p className="text-sm text-gray-500">
        Belum ada jalur pendaftaran yang dibuka
        {prodi.buka ? `. Dibuka ${prodi.buka}` : ''}
      </p>
    );
  }

  return <p className="text-sm font-medium text-red-600">Pendaftaran ditutup</p>;
};

export default StatusJalur;