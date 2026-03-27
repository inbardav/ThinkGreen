import pool from "../db/pool.js";

export const createChallengesTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS challenges (
            id            SERIAL PRIMARY KEY,
            title         VARCHAR(255) NOT NULL,
            description   TEXT,
            goal          INTEGER NOT NULL,
            reward_points INTEGER NOT NULL,
            start_date    DATE,
            end_date      DATE
        )
    `);
};

export const createChallenge = async ({ title, description, goal, reward_points, start_date, end_date }) => {
    const { rows } = await pool.query(
        `INSERT INTO challenges (title, description, goal, reward_points, start_date, end_date)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [title, description || null, goal, reward_points, start_date || null, end_date || null]
    );
    return rows[0];
};

export const getAllChallenges = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM challenges ORDER BY id`
    );
    return rows;
};

export const getChallengeById = async (id) => {
    const { rows } = await pool.query(
        `SELECT * FROM challenges WHERE id = $1`,
        [id]
    );
    return rows[0] || null;
};

export const updateChallenge = async (id, { title, description, goal, reward_points, start_date, end_date }) => {
    const { rows } = await pool.query(
        `UPDATE challenges
         SET title = $1, description = $2, goal = $3, reward_points = $4, start_date = $5, end_date = $6
         WHERE id = $7
         RETURNING *`,
        [title, description || null, goal, reward_points, start_date || null, end_date || null, id]
    );
    return rows[0] || null;
};

export const deleteChallenge = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM challenges WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
