
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all customers (Public)
  router.get("/", async (req, res) => {
    try {
      const [customers] = await db.query(
        "SELECT * FROM customers ORDER BY customer_id DESC"
      );

      res.json({
        success: true,
        customers,
      });
    } catch (error) {
      console.error("Fetch customers error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch customers",
      });
    }
  });

  // POST: Add a new customer (Admin Only)
  router.post("/", authMiddleware, async (req, res) => {
    try {
      const { customer_name, phone, email, address } = req.body;

      if (!customer_name || !customer_name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Customer name is required",
        });
      }

      const [result] = await db.query(
        `INSERT INTO customers
        (customer_name, phone, email, address)
        VALUES (?, ?, ?, ?)`,
        [
          customer_name.trim(),
          phone || null,
          email || null,
          address || null,
        ]
      );

      res.status(201).json({
        success: true,
        message: "Customer added successfully",
        customer_id: result.insertId,
      });
    } catch (error) {
      console.error("Add customer error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to add customer",
      });
    }
  });

  return router;
};
