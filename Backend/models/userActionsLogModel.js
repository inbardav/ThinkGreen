import pool from "../db/pool.js";

export const createUserActionsLogTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS user_actions_log (
            id         SERIAL PRIMARY KEY,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            action_id  INTEGER NOT NULL REFERENCES green_actions(id) ON DELETE CASCADE,
            created_at TIMESTAMP DEFAULT NOW()
        )
    `);
};

export const createUserActionLog = async ({ user_id, action_id }) => {
    const { rows } = await pool.query(
        `INSERT INTO user_actions_log (user_id, action_id)
         VALUES ($1, $2)
         RETURNING *`,
        [user_id, action_id]
    );
    return rows[0];
};

export const getAllUserActionsLogs = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM user_actions_log ORDER BY id DESC`
    );
    return rows;
};

export const getUserActionsLogsByUserId = async (user_id) => {
    const { rows } = await pool.query(
        `SELECT * FROM user_actions_log WHERE user_id = $1 ORDER BY created_at DESC`,
        [user_id]
    );
    return rows;
};

export const deleteUserActionLog = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM user_actions_log WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
