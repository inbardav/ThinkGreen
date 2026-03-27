import pool from "../db/pool.js";

export const createRewardsTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS rewards (
            id          SERIAL PRIMARY KEY,
            name        VARCHAR(255) NOT NULL,
            description TEXT,
            cost_points INTEGER NOT NULL,
            stock       INTEGER DEFAULT 0,
            image_url   VARCHAR(255),
            created_at  TIMESTAMP DEFAULT NOW()
        )
    `);
};

export const createReward = async ({ name, description, cost_points, stock, image_url }) => {
    const { rows } = await pool.query(
        `INSERT INTO rewards (name, description, cost_points, stock, image_url)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [name, description || null, cost_points, stock || 0, image_url || null]
    );
    return rows[0];
};

export const getAllRewards = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM rewards ORDER BY id`
    );
    return rows;
};

export const getRewardById = async (id) => {
    const { rows } = await pool.query(
        `SELECT * FROM rewards WHERE id = $1`,
        [id]
    );
    return rows[0] || null;
};

export const updateReward = async (id, { name, description, cost_points, stock, image_url }) => {
    const { rows } = await pool.query(
        `UPDATE rewards
         SET name = $1, description = $2, cost_points = $3, stock = $4, image_url = $5
         WHERE id = $6
         RETURNING *`,
        [name, description || null, cost_points, stock || 0, image_url || null, id]
    );
    return rows[0] || null;
};

export const deleteReward = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM rewards WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
