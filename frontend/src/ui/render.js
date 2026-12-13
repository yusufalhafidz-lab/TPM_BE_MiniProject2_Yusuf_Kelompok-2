// File ini untuk mengurus TAMPILAN saja
import { hitungSisaHari, teksSisaHari, formatTanggal, ambilTanggal } from "../utils/helpers.js";

export const ambilIsiForm = () => {
  return {
    judul: document.querySelector("#judul").value,
    matkul: document.querySelector("#matkul").value,
    deadline: document.querySelector("#deadline").value,
    catatan: document.querySelector("#catatan").value,
  };
};

// Mengisi dropdown mata kuliah dari data database
export const isiPilihanMatkul = (daftarKategori) => {
  const select = document.querySelector("#matkul");
  select.textContent = "";

  const pilihAwal = document.createElement("option");
  pilihAwal.value = "";
  pilihAwal.textContent = "-- Pilih mata kuliah --";
  select.appendChild(pilihAwal);

  daftarKategori.forEach((kategori) => {
    const pilihan = document.createElement("option");
    pilihan.value = kategori.id;
    pilihan.textContent = kategori.name;
    select.appendChild(pilihan);
  });
};

export const isiForm = (tugas) => {
  document.querySelector("#judul").value = tugas.title;
  document.querySelector("#matkul").value = tugas.categoryId;
  document.querySelector("#deadline").value = ambilTanggal(tugas.deadline);
  document.querySelector("#catatan").value = tugas.note || "";
  document.querySelector("#judul-form").textContent = "Edit Tugas";
  document.querySelector("#tombol-simpan").textContent = "Simpan Perubahan";
  document.querySelector("#tombol-batal").hidden = false;
};

export const kosongkanForm = () => {
  document.querySelector("#form-tugas").reset();
  document.querySelector("#judul-form").textContent = "Tambah Tugas";
  document.querySelector("#tombol-simpan").textContent = "Simpan";
  document.querySelector("#tombol-batal").hidden = true;
  tampilkanError({});
};

export const tampilkanError = (errors) => {
  document.querySelector("#error-judul").textContent = errors.judul || "";
  document.querySelector("#error-matkul").textContent = errors.matkul || "";
  document.querySelector("#error-deadline").textContent = errors.deadline || "";
};

export const tampilkanStatus = (pesan) => {
  document.querySelector("#status").textContent = pesan;
};

export const kunciTombolSimpan = (terkunci) => {
  document.querySelector("#tombol-simpan").disabled = terkunci;
};

export const tampilkanStatistik = (statistik) => {
  const { total, selesai, belum, terlambat } = statistik;
  document.querySelector("#statistik").textContent =
    `Total: ${total} | Selesai: ${selesai} | Belum: ${belum} | Terlambat: ${terlambat}`;
};

export const tampilkanDaftar = (daftar, aksi) => {
  const ul = document.querySelector("#daftar-tugas");
  ul.textContent = "";

  if (daftar.length === 0) {
    const kosong = document.createElement("li");
    kosong.textContent = "Tidak ada tugas.";
    ul.appendChild(kosong);
    return;
  }

  daftar.forEach((tugas) => {
    const { id, title, deadline, note, done, category } = tugas;
    const sisa = hitungSisaHari(deadline);

    const li = document.createElement("li");
    if (done) {
      li.className = "selesai";
    } else if (sisa < 0) {
      li.className = "terlambat";
    } else if (sisa <= 2) {
      li.className = "mendesak";
    }

    const judulTugas = document.createElement("strong");
    judulTugas.textContent = title;

    const info = document.createElement("p");
    info.textContent = `${category.name} | ${formatTanggal(deadline)} | ${teksSisaHari(sisa)}`;

    li.append(judulTugas, info);

    if (note) {
      const teksCatatan = document.createElement("p");
      teksCatatan.textContent = `Catatan: ${note}`;
      li.appendChild(teksCatatan);
    }

    const tombolSelesai = document.createElement("button");
    tombolSelesai.textContent = done ? "Batal selesai" : "Tandai selesai";
    tombolSelesai.addEventListener("click", () => aksi.selesai(id));

    const tombolEdit = document.createElement("button");
    tombolEdit.textContent = "Edit";
    tombolEdit.addEventListener("click", () => aksi.edit(id));

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", () => aksi.hapus(id));

    li.append(tombolSelesai, tombolEdit, tombolHapus);
    ul.appendChild(li);
  });
};
