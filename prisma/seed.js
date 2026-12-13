// Mengisi database dengan 5 mata kuliah + 20 tugas contoh
import prisma from "../src/utils/prismaClient.js";

// [judul tugas, deadline dalam hari dari sekarang]
const dataAwal = [
  { name: "Back End", lecturer: "Pak Jaya", tugas: [["Mini Project 1", -3], ["Mini Project 2", 5], ["Latihan REST API", 2], ["Quiz Prisma", 9]] },
  { name: "Front End", lecturer: "Bu Rina", tugas: [["Landing Page", -1], ["Latihan Flexbox", 3], ["Project React", 12], ["Quiz DOM", 6]] },
  { name: "Basis Data", lecturer: "Pak Dimas", tugas: [["Desain ERD", -4], ["Latihan Query JOIN", 1], ["Normalisasi Tabel", 7], ["Quiz SQL", 10]] },
  { name: "Matematika", lecturer: "Bu Sari", tugas: [["Soal Integral", -2], ["Soal Matriks", 4], ["Latihan Limit", 8], ["Rangkuman Bab 5", 13]] },
  { name: "Bahasa Inggris", lecturer: "Mr. Andy", tugas: [["Essay 300 Kata", 0], ["Presentasi Kelompok", 11], ["Latihan Grammar", 2], ["Vocabulary Quiz", 14]] },
];

const hariDariSekarang = (hari) => new Date(Date.now() + hari * 24 * 60 * 60 * 1000);

const main = async () => {
  // hapus data lama supaya seed bisa dijalankan berulang kali
  await prisma.item.deleteMany();
  await prisma.category.deleteMany();

  for (const { name, lecturer, tugas } of dataAwal) {
    await prisma.category.create({
      data: {
        name,
        lecturer,
        items: {
          create: tugas.map(([title, hari]) => ({
            title,
            deadline: hariDariSekarang(hari),
            note: "Data dummy",
            done: hari < 0, // yang deadline-nya sudah lewat dianggap selesai
          })),
        },
      },
    });
  }

  const jumlah = await prisma.item.count();
  console.log(`Seed selesai: ${dataAwal.length} mata kuliah, ${jumlah} tugas`);
};

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
