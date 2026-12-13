import express from "express";
import { getItems, getItemById, createItem, updateItem, deleteItem } from "../controllers/itemController.js";
import { validateId, validateItem } from "../middlewares/validator.js";

const router = express.Router();

router.get("/", getItems);
router.get("/:id", validateId, getItemById);
router.post("/", validateItem, createItem);
router.put("/:id", validateId, validateItem, updateItem);
router.delete("/:id", validateId, deleteItem);

export default router;
