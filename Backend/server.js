import express from "express";
import dotenv from "dotenv";
import pool from "./db/pool.js";
import { createUsersTable } from "./models/userModel.js";
import { createGreenActionsTable } from "./models/greenActionModel.js";
import { createUserActionsLogTable } from "./models/userActionsLogModel.js";
import { createChallengesTable } from "./models/challengeModel.js";
import { createUserChallengesTable } from "./models/userChallengeModel.js";
import { createRewardsTable } from "./models/rewardModel.js";
import { createUserRewardsLogTable } from "./models/userRewardLogModel.js";
import userRoutes from "./routes/userRoutes.js";
import greenActionRoutes from "./routes/greenActionRoutes.js";
import userActionsLogRoutes from "./routes/userActionsLogRoutes.js";
import challengeRoutes from "./routes/challengeRoutes.js";
import userChallengeRoutes from "./routes/userChallengeRoutes.js";
import rewardRoutes from "./routes/rewardRoutes.js";
import userRewardLogRoutes from "./routes/userRewardLogRoutes.js";

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/green-actions", greenActionRoutes);
app.use("/api/user-actions-log", userActionsLogRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/user-challenges", userChallengeRoutes);
app.use("/api/rewards", rewardRoutes);
app.use("/api/user-rewards-log", userRewardLogRoutes);

// Main basic route
app.get("/", (_req, res) => {
    res.send("Hello from Express server!");
});

app.listen(port, async () => {
    console.log(`Server is listening at http://localhost:${port}`);
    try {
        await pool.connect();
        console.log(`Connected to PostgreSQL database: ${process.env.DB_NAME}`);
        await createUsersTable();
        console.log("Users table ready");
        await createGreenActionsTable();
        console.log("Green actions table ready");
        
        // יצירת הטבלאות החדשות
        await createUserActionsLogTable();
        console.log("User actions log table ready");
        await createChallengesTable();
        console.log("Challenges table ready");
        await createUserChallengesTable();
        console.log("User challenges table ready");
        await createRewardsTable();
        console.log("Rewards table ready");
        await createUserRewardsLogTable();
        console.log("User rewards log table ready");
    } catch (err) {
        console.error("Startup error:", err.message);
    }
});
