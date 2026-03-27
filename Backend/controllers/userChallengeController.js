import * as userChallengeModel from "../models/userChallengeModel.js";

export const createUserChallenge = async (req, res) => {
    const { user_id, challenge_id } = req.body;
    if (!user_id || !challenge_id) {
        return res.status(400).json({ error: "user_id and challenge_id are required" });
    }
    const userChallenge = await userChallengeModel.createUserChallenge(req.body);
    res.status(201).json(userChallenge);
};

export const getAllUserChallenges = async (_req, res) => {
    const userChallenges = await userChallengeModel.getAllUserChallenges();
    res.json(userChallenges);
};

export const getUserChallengesByUserId = async (req, res) => {
    const userChallenges = await userChallengeModel.getUserChallengesByUserId(req.params.user_id);
    res.json(userChallenges);
};

export const updateUserChallengeProgress = async (req, res) => {
    const { current_progress, is_completed } = req.body;
    if (current_progress === undefined) {
        return res.status(400).json({ error: "current_progress is required" });
    }
    const userChallenge = await userChallengeModel.updateUserChallengeProgress(req.params.id, { current_progress, is_completed: is_completed || false });
    if (!userChallenge) return res.status(404).json({ error: "User challenge not found" });
    res.json(userChallenge);
};

export const deleteUserChallenge = async (req, res) => {
    const userChallenge = await userChallengeModel.deleteUserChallenge(req.params.id);
    if (!userChallenge) return res.status(404).json({ error: "User challenge not found" });
    res.json(userChallenge);
};
