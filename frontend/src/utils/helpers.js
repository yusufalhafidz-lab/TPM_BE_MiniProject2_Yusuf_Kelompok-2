// Fungsi bantuan: cek form dan urusan tanggal

export const cekForm = (data) => {
  const { judul, matkul, deadline } = data;
  const errors = {};

  if (judul.trim() === "") {
    errors.judul = "Judul tugas harus diisi";
  }
  if (matkul === "") {
    errors.matkul = "Pilih mata kuliah";
  }
  if (deadline === "") {
    errors.deadline = "Deadline harus diisi";
  }

  return errors;
};

// Dari server tanggal berbentuk "2026-12-25T00:00:00.000Z", kita ambil 10 huruf pertama
export const ambilTanggal = (iso) => iso.slice(0, 10);

const buatTanggal = (teks) => {
  const [tahun, bulan, hari] = teks.split("-").map(Number);
  return new Date(tahun, bulan - 1, hari);
};

export const hitungSisaHari = (deadline) => {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const selisih = buatTanggal(ambilTanggal(deadline)) - hariIni;
  return Math.round(selisih / (1000 * 60 * 60 * 24));
};

export const teksSisaHari = (sisa) => {
  if (sisa < 0) {
    return `Terlambat ${Math.abs(sisa)} hari`;
  }
  if (sisa === 0) {
    return "Deadline hari ini!";
  }
  return `${sisa} hari lagi`;
};

export const formatTanggal = (iso) => ambilTanggal(iso).split("-").reverse().join("/");
