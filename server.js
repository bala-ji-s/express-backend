import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/userRoutes.js";

// ✅ Load .env first
dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", userRouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ mongoDB connected"))
  .catch((err) => console.log("❌ cannot connect DB", err));

app.listen(PORT, () =>
  console.log(`🚀 server running on http://localhost:${PORT}`)
);
