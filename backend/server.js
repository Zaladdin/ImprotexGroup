import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import contactRouter from "./routes/contact.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// --- API ---
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/contact", contactRouter);

// --- Production: serve built frontend ---
const dist = path.resolve(__dirname, "../frontend/dist");
app.use(express.static(dist));
app.get("*", (_req, res) => {
  res.sendFile(path.join(dist, "index.html"), (err) => {
    if (err) res.status(200).send("Improtex API çalışır. Frontend build edilməyib.");
  });
});

app.listen(PORT, () => console.log(`Improtex API -> http://localhost:${PORT}`));
