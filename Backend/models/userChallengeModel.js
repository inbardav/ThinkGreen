import pool from "../db/pool.js";

export const createUserChallengesTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS user_challenges (
            id               SERIAL PRIMARY KEY,
            user_id          INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            challenge_id     INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
            current_progress INTEGER DEFAULT 0,
            is_completed     BOOLEAN DEFAULT FALSE,
            joined_at        TIMESTAMP DEFAULT NOW()
        )
    `);
};

export const createUserChallenge = async ({ user_id, challenge_id }) => {
    const { rows } = await pool.query(
        `INSERT INTO user_challenges (user_id, challenge_id)
         VALUES ($1, $2)
         RETURNING *`,
        [user_id, challenge_id]
    );
    return rows[0];
};

export const getAllUserChallenges = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM user_challenges ORDER BY id DESC`
    );
    return rows;
};

export const getUserChallengesByUserId = async (user_id) => {
    const { rows } = await pool.query(
        `SELECT * FROM user_challenges WHERE user_id = $1 ORDER BY joined_at DESC`,
        [user_id]
    );
    return rows;
};

export const updateUserChallengeProgress = async (id, { current_progress, is_completed }) => {
    const { rows } = await pool.query(
        `UPDATE user_challenges
         SET current_progress = $1, is_completed = $2
         WHERE id = $3
         RETURNING *`,
        [current_progress, is_completed, id]
    );
    return rows[0] || null;
};

export const deleteUserChallenge = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM user_challenges WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
