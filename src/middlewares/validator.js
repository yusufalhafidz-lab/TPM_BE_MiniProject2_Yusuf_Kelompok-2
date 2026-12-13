// Memeriksa input sebelum sampai ke controller
import { AppError } from "./errorHandler.js";

export const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError(400, "ID harus berupa angka bulat positif"));
  }
  req.params.id = id; // ubah dari teks jadi angka
  next();
};

export const validateCategory = (req, res, next) => {
  const { name, lecturer } = req.body || {};

  if (typeof name !== "string" || name.trim() === "") {
    return next(new AppError(400, "name wajib diisi"));
  }
  if (lecturer !== undefined && lecturer !== null && typeof lecturer !== "string") {
    return next(new AppError(400, "lecturer harus berupa teks"));
  }
  next();
};

export const validateItem = (req, res, next) => {
  const { title, deadline, categoryId, note, done } = req.body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return next(new AppError(400, "title wajib diisi"));
  }
  if (typeof deadline !== "string" || Number.isNaN(new Date(deadline).getTime())) {
    return next(new AppError(400, "deadline wajib berupa tanggal yang valid, contoh 2026-12-31"));
  }
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return next(new AppError(400, "categoryId wajib berupa angka bulat positif"));
  }
  if (note !== undefined && note !== null && typeof note !== "string") {
    return next(new AppError(400, "note harus berupa teks"));
  }
  if (done !== undefined && typeof done !== "boolean") {
    return next(new AppError(400, "done harus true atau false"));
  }
  next();
};
