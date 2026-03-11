import cookieParser from "cookie-parser";
import cors from "cors";
import { config } from "dotenv";
import express from "express";
import emotionRoutes from "./router/emotionRoutes.js";

import chatRoutes from "./router/chatRoutes.js";

import { dbConnection } from "./database/db.Connection.js";
import authRoutes from "./router/authRoutes.js";
import  chatWithAI  from "./router/aiRoute.js";
const app = express();
config({ path: "./config.env" });

app.use(
  cors({
    origin: ["http://localhost:5173", "http://192.168.1.6:5000/api"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", emotionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/ai", chatWithAI);
app.use("/api/chat", chatRoutes);


dbConnection();

export default app;
