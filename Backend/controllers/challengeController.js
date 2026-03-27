import * as challengeModel from "../models/challengeModel.js";

export const createChallenge = async (req, res) => {
    const { title, goal, reward_points } = req.body;
    if (!title || goal === undefined || reward_points === undefined) {
        return res.status(400).json({ error: "title, goal, and reward_points are required" });
    }
    const challenge = await challengeModel.createChallenge(req.body);
    res.status(201).json(challenge);
};

export const getAllChallenges = async (_req, res) => {
    const challenges = await challengeModel.getAllChallenges();
    res.json(challenges);
};

export const getChallengeById = async (req, res) => {
    const challenge = await challengeModel.getChallengeById(req.params.id);
    if (!challenge) return res.status(404).json({ error: "Challenge not found" });
    res.json(challenge);
};

export const updateChallenge = async (req, res) => {
    const { title, goal, reward_points } = req.body;
    if (!title || goal === undefined || reward_points === undefined) {
        return res.status(400).json({ error: "title, goal, and reward_points are required" });
    }
    const challenge = await challengeModel.updateChallenge(req.params.id, req.body);
    if (!challenge) return res.status(404).json({ error: "Challenge not found" });
    res.json(challenge);
};

export const deleteChallenge = async (req, res) => {
    const challenge = await challengeModel.deleteChallenge(req.params.id);
    if (!challenge) return res.status(404).json({ error: "Challenge not found" });
    res.json(challenge);
};
