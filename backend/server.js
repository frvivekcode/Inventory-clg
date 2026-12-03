
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2/promise");

dotenv.config();

const app = express();

// Import routes
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const customerRoutes = require("./routes/customerRoutes");
const salesRoutes = require("./routes/salesRoutes");
const authRoutes = require("./routes/authRoutes");
const stockAdjustmentRoutes = require("./routes/stockAdjustmentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({host: process.env.DB_HOST,port: Number(process.env.DB_PORT) || 3306,user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,});

// Register API routes
app.use("/api/products", productRoutes(db));
app.use("/api/categories", categoryRoutes(db));
app.use("/api/suppliers", supplierRoutes(db));
app.use("/api/customers", customerRoutes(db));
app.use("/api/sales", salesRoutes(db));
app.use("/api/stock-adjustments", stockAdjustmentRoutes(db));
app.use("/api/auth", authRoutes(db));
app.use("/api/dashboard", dashboardRoutes(db));

// Test API
app.get("/", (req, res) => {
  res.send("Z Mart Backend is running!");
});

// Test database connection
app.get("/api/db-test", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT DATABASE() AS databaseName"
    );

    res.json({
      success: true,
      message: "MySQL connected successfully!",
      database: rows[0].databaseName,
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Z Mart Backend running on port ${PORT}`);
});

module.exports = { app, db };
