import pool from "../db/pool.js";

export const createGreenActionsTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS green_actions (
            id          SERIAL PRIMARY KEY,
            action_type VARCHAR(100) NOT NULL,
            points      INTEGER NOT NULL
        )
    `);
};

export const createGreenAction = async ({ action_type, points }) => {
    const { rows } = await pool.query(
        `INSERT INTO green_actions (action_type, points)
         VALUES ($1, $2)
         RETURNING *`,
        [action_type, points]
    );
    return rows[0];
};

export const getAllGreenActions = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM green_actions ORDER BY id`
    );
    return rows;
};

export const getGreenActionById = async (id) => {
    const { rows } = await pool.query(
        `SELECT * FROM green_actions WHERE id = $1`,
        [id]
    );
    return rows[0] || null;
};

export const updateGreenAction = async (id, { action_type, points }) => {
    const { rows } = await pool.query(
        `UPDATE green_actions
         SET action_type = $1, points = $2
         WHERE id = $3
         RETURNING *`,
        [action_type, points, id]
    );
    return rows[0] || null;
};

export const deleteGreenAction = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM green_actions WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
