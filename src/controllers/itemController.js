// Logika CRUD untuk tugas (Item)
import prisma from "../utils/prismaClient.js";
import { success } from "../utils/response.js";
import { AppError } from "../middlewares/errorHandler.js";

export const getItems = async (req, res, next) => {
  try {
    const { categoryId, done } = req.query;
    const where = {};

    if (categoryId !== undefined) {
      if (Number.isNaN(Number(categoryId))) {
        throw new AppError(400, "categoryId harus berupa angka");
      }
      where.categoryId = Number(categoryId);
    }
    if (done !== undefined) {
      where.done = done === "true";
    }

    const items = await prisma.item.findMany({
      where,
      include: { category: true }, // sertakan data mata kuliahnya
      orderBy: { deadline: "asc" },
    });
    return success(res, items, "Berhasil mengambil daftar tugas");
  } catch (error) {
    next(error);
  }
};

export const getItemById = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });
    if (!item) {
      throw new AppError(404, "Tugas tidak ditemukan");
    }
    return success(res, item, "Berhasil mengambil tugas");
  } catch (error) {
    next(error);
  }
};

export const createItem = async (req, res, next) => {
  try {
    const { title, deadline, note, done, categoryId } = req.body;
    const item = await prisma.item.create({
      data: { title: title.trim(), deadline: new Date(deadline), note, done, categoryId },
      include: { category: true },
    });
    return success(res, item, "Tugas berhasil dibuat", 201);
  } catch (error) {
    next(error);
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const { title, deadline, note, done, categoryId } = req.body;
    const item = await prisma.item.update({
      where: { id: req.params.id },
      data: { title: title.trim(), deadline: new Date(deadline), note, done, categoryId },
      include: { category: true },
    });
    return success(res, item, "Tugas berhasil diubah");
  } catch (error) {
    next(error);
  }
};

export const deleteItem = async (req, res, next) => {
  try {
    await prisma.item.delete({ where: { id: req.params.id } });
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};
