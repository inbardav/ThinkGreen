import { Router } from "express";
import { createUserRewardLog, getAllUserRewardsLogs, getUserRewardsLogsByUserId, deleteUserRewardLog } from "../controllers/userRewardLogController.js";

const router = Router();

router.post("/", createUserRewardLog);
router.get("/", getAllUserRewardsLogs);
router.get("/user/:user_id", getUserRewardsLogsByUserId);
router.delete("/:id", deleteUserRewardLog);

export default router;
