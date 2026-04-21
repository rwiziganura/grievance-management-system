const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");
const path = require("path");

const app = express();

// CORS FIX
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SERVE IMAGES
app.use("/uploads", express.static("uploads"));

// MYSQL CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "grievance_system"
});

db.connect(err => {
  if (err) {
    console.error("DB ERROR:", err);
    return;
  }
  console.log("MySQL Connected...");
});

// MULTER SETUP
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// TRACKING ID FUNCTION
const getTrackingId = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT tracking_id FROM complaints ORDER BY id DESC LIMIT 1", (err, result) => {
      if (err) return reject(err);

      let next = 1;

      if (result.length > 0) {
        const last = result[0].tracking_id;
        const num = parseInt(last.split("-")[2]);
        next = num + 1;
      }

      const year = new Date().getFullYear();
      const id = `GRV-${year}-${String(next).padStart(3, "0")}`;

      resolve(id);
    });
  });
};

// POST COMPLAINT
app.post("/api/complaints", upload.single("image"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { name, phone, category, description, latitude, longitude } = req.body;
    const image = req.file ? req.file.filename : null;

    const trackingId = await getTrackingId();

    const sql = `
      INSERT INTO complaints 
      (tracking_id, name, phone, category, description, image, latitude, longitude)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [trackingId, name, phone, category, description, image, latitude, longitude], (err) => {
      if (err) {
        console.error("DB INSERT ERROR:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.json({ message: "Complaint submitted", trackingId });
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: "Server crashed" });
  }
});

// GET ALL
app.get("/api/complaints", (req, res) => {
  db.query("SELECT * FROM complaints ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// UPDATE STATUS
app.put("/api/complaints/:id/status", (req, res) => {
  const { status } = req.body;

  db.query("UPDATE complaints SET status=? WHERE id=?", [status, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Updated" });
  });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
