
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all suppliers (Public)
  router.get("/", async (req, res) => {
    try {
      const [suppliers] = await db.query(
        "SELECT * FROM suppliers ORDER BY supplier_id DESC"
      );

      res.json({
        success: true,
        suppliers,
      });
    } catch (error) {
      console.error("Fetch suppliers error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch suppliers",
      });
    }
  });

  // POST: Add a new supplier (Admin Only)
  router.post("/", authMiddleware, async (req, res) => {
    try {
      const { supplier_name, phone, email, address } = req.body;

      if (!supplier_name || !supplier_name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Supplier name is required",
        });
      }

      const [result] = await db.query(
        `INSERT INTO suppliers
        (supplier_name, phone, email, address)
        VALUES (?, ?, ?, ?)`,
        [
          supplier_name.trim(),
          phone || null,
          email || null,
          address || null,
        ]
      );

      res.status(201).json({
        success: true,
        message: "Supplier added successfully",
        supplier_id: result.insertId,
      });
    } catch (error) {
      console.error("Add supplier error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to add supplier",
      });
    }
  });

  return router;
};
