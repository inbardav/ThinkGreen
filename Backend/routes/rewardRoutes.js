import { Router } from "express";
import { createReward, getAllRewards, getRewardById, updateReward, deleteReward } from "../controllers/rewardController.js";

const router = Router();

router.post("/", createReward);
router.get("/", getAllRewards);
router.get("/:id", getRewardById);
router.put("/:id", updateReward);
router.delete("/:id", deleteReward);

export default router;
