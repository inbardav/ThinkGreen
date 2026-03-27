import { Router } from "express";
import { createUserActionLog, getAllUserActionsLogs, getUserActionsLogsByUserId, deleteUserActionLog } from "../controllers/userActionsLogController.js";

const router = Router();

router.post("/", createUserActionLog);
router.get("/", getAllUserActionsLogs);
router.get("/user/:user_id", getUserActionsLogsByUserId);
router.delete("/:id", deleteUserActionLog);

export default router;
