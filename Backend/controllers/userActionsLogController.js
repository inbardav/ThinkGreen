import * as userActionsLogModel from "../models/userActionsLogModel.js";

export const createUserActionLog = async (req, res) => {
    const { user_id, action_id } = req.body;
    if (!user_id || !action_id) {
        return res.status(400).json({ error: "user_id and action_id are required" });
    }
    const log = await userActionsLogModel.createUserActionLog(req.body);
    res.status(201).json(log);
};

export const getAllUserActionsLogs = async (_req, res) => {
    const logs = await userActionsLogModel.getAllUserActionsLogs();
    res.json(logs);
};

export const getUserActionsLogsByUserId = async (req, res) => {
    const logs = await userActionsLogModel.getUserActionsLogsByUserId(req.params.user_id);
    res.json(logs);
};

export const deleteUserActionLog = async (req, res) => {
    const log = await userActionsLogModel.deleteUserActionLog(req.params.id);
    if (!log) return res.status(404).json({ error: "Log not found" });
    res.json(log);
};
