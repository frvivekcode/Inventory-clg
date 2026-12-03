
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all active products (Public)
  router.get("/", async (req, res) => {
    try {
      const [products] = await db.query(`
        SELECT
          p.*,
          c.category_name,
          s.supplier_name
        FROM products p
        LEFT JOIN categories c
          ON p.category_id = c.category_id
        LEFT JOIN suppliers s
          ON p.supplier_id = s.supplier_id
        WHERE p.is_active = 1
        ORDER BY p.product_id DESC
      `);

      res.json({
        success: true,
        products,
      });
    } catch (error) {
      console.error("Fetch products error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch products",
      });
    }
  });

  // POST: Add product (Admin Only)
  router.post("/", authMiddleware, async (req, res) => {
    try {
      const {
        category_id,
        supplier_id,
        sku,
        product_name,
        purchase_price,
        selling_price,
        quantity,
        min_stock_level,
      } = req.body;

      if (
        !category_id ||
        !supplier_id ||
        !sku?.trim() ||
        !product_name?.trim() ||
        purchase_price == null ||
        selling_price == null
      ) {
        return res.status(400).json({
          success: false,
          message: "Required product details are missing",
        });
      }

      const [result] = await db.query(
        `INSERT INTO products (
          category_id,
          supplier_id,
          sku,
          product_name,
          purchase_price,
          selling_price,
          quantity,
          min_stock_level
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          category_id,
          supplier_id,
          sku.trim(),
          product_name.trim(),
          purchase_price,
          selling_price,
          quantity ?? 0,
          min_stock_level ?? 5,
        ]
      );

      res.status(201).json({
        success: true,
        message: "Product added successfully",
        product_id: result.insertId,
      });
    } catch (error) {
      console.error("Add product error:", error.message);

      res.status(500).json({
        success: false,
        message:
          error.code === "ER_DUP_ENTRY"
            ? "SKU already exists. Please use a unique SKU."
            : "Failed to add product",
      });
    }
  });

  // PUT: Update product (Admin Only)
  router.put("/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;

      const {
        category_id,
        supplier_id,
        sku,
        product_name,
        purchase_price,
        selling_price,
        quantity,
        min_stock_level,
      } = req.body;

      if (
        !category_id ||
        !supplier_id ||
        !sku?.trim() ||
        !product_name?.trim() ||
        purchase_price == null ||
        selling_price == null ||
        quantity == null ||
        min_stock_level == null
      ) {
        return res.status(400).json({
          success: false,
          message: "Required product details are missing",
        });
      }

      const [result] = await db.query(
        `UPDATE products SET
          category_id = ?,
          supplier_id = ?,
          sku = ?,
          product_name = ?,
          purchase_price = ?,
          selling_price = ?,
          quantity = ?,
          min_stock_level = ?
        WHERE product_id = ? AND is_active = 1`,
        [
          category_id,
          supplier_id,
          sku.trim(),
          product_name.trim(),
          purchase_price,
          selling_price,
          quantity,
          min_stock_level,
          id,
        ]
      );

      if (result.affectedRows === 0) {
        const [existing] = await db.query(
          "SELECT product_id FROM products WHERE product_id = ? AND is_active = 1",
          [id]
        );

        if (existing.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Product not found or archived",
          });
        }
      }

      res.json({
        success: true,
        message: "Product updated successfully",
      });
    } catch (error) {
      console.error("Update product error:", error.message);

      res.status(500).json({
        success: false,
        message:
          error.code === "ER_DUP_ENTRY"
            ? "SKU already exists. Please use a unique SKU."
            : "Failed to update product",
      });
    }
  });

  // DELETE: Archive product (Admin Only)
  router.delete("/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await db.query(
        `UPDATE products
         SET is_active = 0
         WHERE product_id = ? AND is_active = 1`,
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found or already archived",
        });
      }

      res.json({
        success: true,
        message: "Product archived successfully",
      });
    } catch (error) {
      console.error("Archive product error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to archive product",
      });
    }
  });

  return router;
};
