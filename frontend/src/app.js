// File utama: menghubungkan API (data dari database) dengan tampilan
import { getCategories, getItems, createItem, updateItem, deleteItem } from "./api/api.js";
import { cekForm, hitungSisaHari } from "./utils/helpers.js";
import { ambilIsiForm, isiPilihanMatkul, isiForm, kosongkanForm, tampilkanError, tampilkanStatus, kunciTombolSimpan, tampilkanStatistik, tampilkanDaftar } from "./ui/render.js";

let daftarTugas = [];      // salinan data dari database
let idEdit = null;         // null = tambah baru, angka = sedang edit
let filterAktif = "semua"; // semua / belum / selesai

const tampilkanUlang = () => {
  // statistik
  const total = daftarTugas.length;
  const selesai = daftarTugas.filter((tugas) => tugas.done).length;
  const terlambat = daftarTugas.filter((tugas) => !tugas.done && hitungSisaHari(tugas.deadline) < 0).length;
  tampilkanStatistik({ total, selesai, belum: total - selesai, terlambat });

  // filter + urut deadline terdekat
  let hasil = daftarTugas;
  if (filterAktif === "belum") {
    hasil = daftarTugas.filter((tugas) => !tugas.done);
  }
  if (filterAktif === "selesai") {
    hasil = daftarTugas.filter((tugas) => tugas.done);
  }
  hasil = [...hasil].sort((a, b) => a.deadline.localeCompare(b.deadline));

  tampilkanDaftar(hasil, { edit: mulaiEdit, hapus: hapusData, selesai: ubahStatus });
};

// Mengubah data tugas menjadi bentuk yang diminta API
const buatPayload = (tugas) => ({
  title: tugas.title,
  deadline: tugas.deadline.slice(0, 10),
  note: tugas.note,
  categoryId: tugas.categoryId,
});

const mulaiEdit = (id) => {
  idEdit = id;
  isiForm(daftarTugas.find((tugas) => tugas.id === id));
};

const batalEdit = () => {
  idEdit = null;
  kosongkanForm();
};

const ubahStatus = async (id) => {
  const tugas = daftarTugas.find((item) => item.id === id);
  try {
    tampilkanStatus("Memperbarui...");
    const hasil = await updateItem(id, { ...buatPayload(tugas), done: !tugas.done });
    const posisi = daftarTugas.findIndex((item) => item.id === id);
    daftarTugas[posisi] = hasil;
    tampilkanUlang();
    tampilkanStatus("");
  } catch (error) {
    tampilkanStatus(error.message);
  }
};

const hapusData = async (id) => {
  if (!window.confirm("Yakin mau hapus tugas ini?")) {
    return;
  }
  try {
    tampilkanStatus("Menghapus...");
    await deleteItem(id);
    daftarTugas = daftarTugas.filter((tugas) => tugas.id !== id);
    if (idEdit === id) {
      batalEdit();
    }
    tampilkanUlang();
    tampilkanStatus("Berhasil dihapus!");
  } catch (error) {
    tampilkanStatus(error.message);
  }
};

const simpanData = async (event) => {
  event.preventDefault();

  const dataForm = ambilIsiForm();
  const errors = cekForm(dataForm);
  tampilkanError(errors);

  if (Object.keys(errors).length > 0) {
    return;
  }

  const payload = {
    title: dataForm.judul.trim(),
    categoryId: Number(dataForm.matkul),
    deadline: dataForm.deadline,
    note: dataForm.catatan.trim(),
  };

  try {
    kunciTombolSimpan(true);
    tampilkanStatus("Menyimpan...");

    if (idEdit === null) {
      const tugasBaru = await createItem(payload);
      daftarTugas.push(tugasBaru);
    } else {
      const hasil = await updateItem(idEdit, payload);
      const posisi = daftarTugas.findIndex((tugas) => tugas.id === idEdit);
      daftarTugas[posisi] = hasil;
      idEdit = null;
    }

    kosongkanForm();
    tampilkanUlang();
    tampilkanStatus("Berhasil disimpan!");
  } catch (error) {
    tampilkanStatus(error.message);
  } finally {
    kunciTombolSimpan(false);
  }
};

const ubahFilter = (event) => {
  filterAktif = event.target.value;
  tampilkanUlang();
};

const mulai = async () => {
  try {
    tampilkanStatus("Memuat data...");
    const [kategori, tugas] = await Promise.all([getCategories(), getItems()]);
    isiPilihanMatkul(kategori);
    daftarTugas = tugas;
    tampilkanStatus("");
  } catch (error) {
    tampilkanStatus(error.message);
  }
  tampilkanUlang();
};

document.querySelector("#form-tugas").addEventListener("submit", simpanData);
document.querySelector("#tombol-batal").addEventListener("click", batalEdit);
document.querySelector("#filter").addEventListener("change", ubahFilter);
mulai();
