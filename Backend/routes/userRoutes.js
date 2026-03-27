import { Router } from "express";
import { createUser, getAllUsers, getUserById, updateUser, deleteUser, deleteAllUsers } from "../controllers/userController.js";

const router = Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/", deleteAllUsers);
router.delete("/:id", deleteUser);

export default router;
