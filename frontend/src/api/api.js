// Semua komunikasi dengan backend ada di sini (menggantikan state.js dan asyncSim.js)
const BASE_URL = "http://localhost:3000/api";

const kirim = async (path, options = {}) => {
  let respon;
  try {
    respon = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (error) {
    throw new Error("Tidak bisa terhubung ke server. Pastikan backend sudah dijalankan.");
  }

  if (respon.status === 204) {
    return null; // 204 = berhasil tapi tidak ada isi
  }

  const hasil = await respon.json();
  if (!respon.ok) {
    throw new Error(hasil.message || "Terjadi kesalahan");
  }
  return hasil.data;
};

export const getCategories = () => kirim("/categories");
export const getItems = () => kirim("/items");
export const createItem = (data) => kirim("/items", { method: "POST", body: JSON.stringify(data) });
export const updateItem = (id, data) => kirim(`/items/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteItem = (id) => kirim(`/items/${id}`, { method: "DELETE" });
