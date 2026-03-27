import pool from "../db/pool.js";

export const createUsersTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id             SERIAL PRIMARY KEY,
            username       VARCHAR(100) UNIQUE NOT NULL,
            password       VARCHAR(255) NOT NULL,
            email          VARCHAR(255) UNIQUE,
            full_name      VARCHAR(150),
            points_balance INTEGER DEFAULT 0,
            id_number      VARCHAR(20) UNIQUE,
            phone          VARCHAR(20),
            role           VARCHAR(50),
            created_at     TIMESTAMP DEFAULT NOW()
        )
    `);
};

export const createUser = async ({ username, password, email, full_name, points_balance, id_number, phone, role }) => {
    const { rows } = await pool.query(
        `INSERT INTO users (username, password, email, full_name, points_balance, id_number, phone, role)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id, username, email, full_name, points_balance, id_number, phone, role, created_at`,
        [username, password, email ?? null, full_name ?? null, points_balance ?? 0, id_number ?? null, phone ?? null, role ?? null]
    );
    return rows[0];
};

export const getAllUsers = async () => {
    const { rows } = await pool.query(
        `SELECT id, username, email, full_name, points_balance, id_number, phone, role, created_at FROM users ORDER BY id`
    );
    return rows;
};

export const getUserById = async (id) => {
    const { rows } = await pool.query(
        `SELECT id, username, email, full_name, points_balance, id_number, phone, role, created_at FROM users WHERE id = $1`,
        [id]
    );
    return rows[0] || null;
};

export const updateUser = async (id, { username, password, email, full_name, points_balance, id_number, phone, role }) => {
    const { rows } = await pool.query(
        `UPDATE users
         SET username = $1, password = $2, email = $3, full_name = $4,
             points_balance = $5, id_number = $6, phone = $7, role = $8
         WHERE id = $9
         RETURNING id, username, email, full_name, points_balance, id_number, phone, role, created_at`,
        [username, password, email ?? null, full_name ?? null, points_balance ?? 0, id_number ?? null, phone ?? null, role ?? null, id]
    );
    return rows[0] || null;
};

export const deleteUser = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING id, username, created_at`,
        [id]
    );
    return rows[0] || null;
};

export const deleteAllUsers = async () => {
    await pool.query(`DELETE FROM users`);
};
