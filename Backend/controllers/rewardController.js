import * as rewardModel from "../models/rewardModel.js";

export const createReward = async (req, res) => {
    const { name, cost_points } = req.body;
    if (!name || cost_points === undefined) {
        return res.status(400).json({ error: "name and cost_points are required" });
    }
    const reward = await rewardModel.createReward(req.body);
    res.status(201).json(reward);
};

export const getAllRewards = async (_req, res) => {
    const rewards = await rewardModel.getAllRewards();
    res.json(rewards);
};

export const getRewardById = async (req, res) => {
    const reward = await rewardModel.getRewardById(req.params.id);
    if (!reward) return res.status(404).json({ error: "Reward not found" });
    res.json(reward);
};

export const updateReward = async (req, res) => {
    const { name, cost_points } = req.body;
    if (!name || cost_points === undefined) {
        return res.status(400).json({ error: "name and cost_points are required" });
    }
    const reward = await rewardModel.updateReward(req.params.id, req.body);
    if (!reward) return res.status(404).json({ error: "Reward not found" });
    res.json(reward);
};

export const deleteReward = async (req, res) => {
    const reward = await rewardModel.deleteReward(req.params.id);
    if (!reward) return res.status(404).json({ error: "Reward not found" });
    res.json(reward);
};
