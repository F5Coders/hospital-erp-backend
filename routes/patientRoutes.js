import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ✅ Create patients table if not exists
db.query(
  `CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id VARCHAR(20) UNIQUE,
    name VARCHAR(100),
    mobile VARCHAR(15) UNIQUE,
    age INT,
    gender VARCHAR(10),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`
);

// ✅ Find or create patient
router.post("/find-or-create", (req, res) => {
  const { name, mobile, age, gender, address } = req.body;

  db.query("SELECT * FROM patients WHERE mobile = ?", [mobile], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length > 0) {
      res.json(results[0]);
    } else {
      const patient_id = "P" + mobile;
      db.query(
        "INSERT INTO patients (patient_id, name, mobile, age, gender, address) VALUES (?, ?, ?, ?, ?, ?)",
        [patient_id, name, mobile, age, gender, address],
        (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          db.query("SELECT * FROM patients WHERE id = ?", [result.insertId], (err, data) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(data[0]);
          });
        }
      );
    }
  });
});

// ✅ Get all patients
router.get("/", (req, res) => {
  db.query("SELECT * FROM patients ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

export default router;
