import { Router } from "express";
import { createUserChallenge, getAllUserChallenges, getUserChallengesByUserId, updateUserChallengeProgress, deleteUserChallenge } from "../controllers/userChallengeController.js";

const router = Router();

router.post("/", createUserChallenge);
router.get("/", getAllUserChallenges);
router.get("/user/:user_id", getUserChallengesByUserId);
router.put("/:id/progress", updateUserChallengeProgress);
router.delete("/:id", deleteUserChallenge);

export default router;
