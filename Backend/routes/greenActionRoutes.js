import { Router } from "express";
import { createGreenAction, getAllGreenActions, getGreenActionById, updateGreenAction, deleteGreenAction } from "../controllers/greenActionController.js";

const router = Router();

router.post("/", createGreenAction);
router.get("/", getAllGreenActions);
router.get("/:id", getGreenActionById);
router.put("/:id", updateGreenAction);
router.delete("/:id", deleteGreenAction);

export default router;
