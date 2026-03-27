import * as userRewardLogModel from "../models/userRewardLogModel.js";

export const createUserRewardLog = async (req, res) => {
    const { user_id, reward_id } = req.body;
    if (!user_id || !reward_id) {
        return res.status(400).json({ error: "user_id and reward_id are required" });
    }
    const log = await userRewardLogModel.createUserRewardLog(req.body);
    res.status(201).json(log);
};

export const getAllUserRewardsLogs = async (_req, res) => {
    const logs = await userRewardLogModel.getAllUserRewardsLogs();
    res.json(logs);
};

export const getUserRewardsLogsByUserId = async (req, res) => {
    const logs = await userRewardLogModel.getUserRewardsLogsByUserId(req.params.user_id);
    res.json(logs);
};

export const deleteUserRewardLog = async (req, res) => {
    const log = await userRewardLogModel.deleteUserRewardLog(req.params.id);
    if (!log) return res.status(404).json({ error: "Log not found" });
    res.json(log);
};
