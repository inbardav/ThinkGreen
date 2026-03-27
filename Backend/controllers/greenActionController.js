import * as greenActionModel from "../models/greenActionModel.js";

export const createGreenAction = async (req, res) => {
    const { action_type, points } = req.body;
    if (!action_type || points === undefined) {
        return res.status(400).json({ error: "action_type and points are required" });
    }
    const action = await greenActionModel.createGreenAction(req.body);
    res.status(201).json(action);
};

export const getAllGreenActions = async (_req, res) => {
    const actions = await greenActionModel.getAllGreenActions();
    res.json(actions);
};

export const getGreenActionById = async (req, res) => {
    const action = await greenActionModel.getGreenActionById(req.params.id);
    if (!action) return res.status(404).json({ error: "Green action not found" });
    res.json(action);
};

export const updateGreenAction = async (req, res) => {
    const { action_type, points } = req.body;
    if (!action_type || points === undefined) {
        return res.status(400).json({ error: "action_type and points are required" });
    }
    const action = await greenActionModel.updateGreenAction(req.params.id, req.body);
    if (!action) return res.status(404).json({ error: "Green action not found" });
    res.json(action);
};

export const deleteGreenAction = async (req, res) => {
    const action = await greenActionModel.deleteGreenAction(req.params.id);
    if (!action) return res.status(404).json({ error: "Green action not found" });
    res.json(action);
};
