import pool from "../db/pool.js";

export const createUserRewardsLogTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS user_rewards_log (
            id          SERIAL PRIMARY KEY,
            user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            reward_id   INTEGER REFERENCES rewards(id) ON DELETE SET NULL,
            redeemed_at TIMESTAMP DEFAULT NOW()
        )
    `);
};

export const createUserRewardLog = async ({ user_id, reward_id }) => {
    const { rows } = await pool.query(
        `INSERT INTO user_rewards_log (user_id, reward_id)
         VALUES ($1, $2)
         RETURNING *`,
        [user_id, reward_id]
    );
    return rows[0];
};

export const getAllUserRewardsLogs = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM user_rewards_log ORDER BY id DESC`
    );
    return rows;
};

export const getUserRewardsLogsByUserId = async (user_id) => {
    const { rows } = await pool.query(
        `SELECT * FROM user_rewards_log WHERE user_id = $1 ORDER BY redeemed_at DESC`,
        [user_id]
    );
    return rows;
};

export const deleteUserRewardLog = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM user_rewards_log WHERE id = $1 RETURNING *`,
        [id]
    );
    return rows[0] || null;
};
