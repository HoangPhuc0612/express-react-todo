import express from "express";
import taskRouter from "./routes/tasksRouter.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
const __dirname = path.resolve();
app.use(express.json());

if (process.env.NODE_ENV !== "production") {
  app.use(cors());
}

app.use("/api/tasks", taskRouter);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server chạy trên cổng ${PORT}`);
  });
});
