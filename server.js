import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/db.js";
import patientRoutes from "./routes/patientRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🏥 Hospital ERP Backend (Hostinger MySQL) Running");
});

app.use("/api/patients", patientRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
