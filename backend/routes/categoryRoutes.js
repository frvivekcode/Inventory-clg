
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all categories (Public)
  router.get("/", async (req, res) => {
    try {
      const [categories] = await db.query(
        "SELECT * FROM categories ORDER BY category_id DESC"
      );

      res.json({
        success: true,
        categories,
      });
    } catch (error) {
      console.error("Fetch categories error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch categories",
      });
    }
  });

  // POST: Add category (Admin only)
  router.post("/", authMiddleware, async (req, res) => {
    try {
      const { category_name, description } = req.body;

      if (!category_name || !category_name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name is required",
        });
      }

      const [result] = await db.query(
        `INSERT INTO categories (category_name, description)
         VALUES (?, ?)`,
        [category_name.trim(), description || null]
      );

      res.status(201).json({
        success: true,
        message: "Category added successfully",
        category_id: result.insertId,
      });
    } catch (error) {
      console.error("Add category error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to add category",
      });
    }
  });

  return router;
};
