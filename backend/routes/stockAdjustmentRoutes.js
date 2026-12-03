
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all stock adjustments (Public)
  router.get("/", async (req, res) => {
    try {
      const [adjustments] = await db.query(`
        SELECT
          sa.*,
          p.product_name,
          p.sku,
          u.name AS admin_name
        FROM stock_adjustments sa
        LEFT JOIN products p
          ON sa.product_id = p.product_id
        LEFT JOIN users u
          ON sa.user_id = u.user_id
        ORDER BY sa.adjustment_id DESC
      `);

      res.json({
        success: true,
        adjustments,
      });
    } catch (error) {
      console.error("Fetch adjustments error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch stock adjustments",
      });
    }
  });

  // POST: Create stock adjustment (Admin Only)
  router.post("/", authMiddleware, async (req, res) => {
    const { product_id, adjustment_type, quantity, reason } = req.body;

    if (
      !product_id ||
      !["IN", "OUT"].includes(adjustment_type) ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) <= 0 ||
      !reason ||
      !reason.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid product, type, quantity and reason are required",
      });
    }

    let connection;
    let transactionStarted = false;

    try {
      connection = await db.getConnection();

      await connection.beginTransaction();
      transactionStarted = true;

      // Find product and lock its stock row
      const [products] = await connection.query(
        "SELECT * FROM products WHERE product_id = ? FOR UPDATE",
        [product_id]
      );

      if (products.length === 0) {
        throw new Error("Product not found");
      }

      const currentStock = Number(products[0].quantity);
      const adjustmentQuantity = Number(quantity);

      // Check stock for OUT adjustment
      if (
        adjustment_type === "OUT" &&
        currentStock < adjustmentQuantity
      ) {
        throw new Error(
          `Insufficient stock. Available: ${currentStock}`
        );
      }

      // Update product quantity
      if (adjustment_type === "IN") {
        await connection.query(
          "UPDATE products SET quantity = quantity + ? WHERE product_id = ?",
          [adjustmentQuantity, product_id]
        );
      } else {
        await connection.query(
          "UPDATE products SET quantity = quantity - ? WHERE product_id = ?",
          [adjustmentQuantity, product_id]
        );
      }

      // Save adjustment history
      const [result] = await connection.query(
        `INSERT INTO stock_adjustments
        (product_id, user_id, adjustment_type, quantity, reason, adjustment_date)
        VALUES (?, ?, ?, ?, ?, NOW())`,
        [
          product_id,
          req.user.user_id,
          adjustment_type,
          adjustmentQuantity,
          reason.trim(),
        ]
      );

      await connection.commit();
      transactionStarted = false;

      res.status(201).json({
        success: true,
        message: "Stock adjusted successfully",
        adjustment_id: result.insertId,
        previous_stock: currentStock,
        new_stock:
          adjustment_type === "IN"
            ? currentStock + adjustmentQuantity
            : currentStock - adjustmentQuantity,
      });

    } catch (error) {
      if (connection && transactionStarted) {
        await connection.rollback();
      }

      console.error("Stock adjustment error:", error.message);

      res.status(400).json({
        success: false,
        message: error.message || "Stock adjustment failed",
      });

    } finally {
      if (connection) {
        connection.release();
      }
    }
  });

  return router;
};
