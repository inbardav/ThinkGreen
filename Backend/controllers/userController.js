import * as userModel from "../models/userModel.js";

export const createUser = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "username and password are required" });
    }
    const user = await userModel.createUser(req.body);
    res.status(201).json(user);
};

export const getAllUsers = async (_req, res) => {
    const users = await userModel.getAllUsers();
    res.json(users);
};

export const getUserById = async (req, res) => {
    const user = await userModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
};

export const updateUser = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "username and password are required" });
    }
    const user = await userModel.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
};

export const deleteUser = async (req, res) => {
    const user = await userModel.deleteUser(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
};

export const deleteAllUsers = async (_req, res) => {
    await userModel.deleteAllUsers();
    res.json({ message: "All users deleted" });
};
