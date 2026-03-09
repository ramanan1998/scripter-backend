import express, { Request, Response } from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import generateRoutes from "./routes/generate";
import authRoutes from "./routes/auth";
import userRoutes from "./routes/user";

mongoose.connect("mongodb+srv://ramananr2698095:ramadmin2024@cluster-001.09p6i0i.mongodb.net/scripter").then(() => console.log("DB connected successfully")).catch(err => console.log(err));

const PORT = 5000;
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: [ process.env.FRONTEND_URL as string, "http://localhost:8080" ],
    credentials: true
}));

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/generate", generateRoutes)

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
