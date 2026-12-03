
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Fetch all sales
  router.get("/", authMiddleware, async (req, res) => {
    try {
      const [sales] = await db.query(`
        SELECT
          s.*,
          c.customer_name,
          u.name AS cashier_name,
          COALESCE(SUM(si.quantity), 0) AS total_items
        FROM sales s
        LEFT JOIN customers c
          ON s.customer_id = c.customer_id
        LEFT JOIN users u
          ON s.user_id = u.user_id
        LEFT JOIN sale_items si
          ON s.sale_id = si.sale_id
        GROUP BY s.sale_id
        ORDER BY s.sale_id DESC
      `);

      res.json({
        success: true,
        sales,
      });
    } catch (error) {
      console.error("Fetch sales error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch sales",
      });
    }
  });

  // GET: Fetch single sale with items
  router.get("/:id", authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;

      const [sales] = await db.query(
        `SELECT
          s.*,
          c.customer_name,
          u.name AS cashier_name
         FROM sales s
         LEFT JOIN customers c ON s.customer_id = c.customer_id
         LEFT JOIN users u ON s.user_id = u.user_id
         WHERE s.sale_id = ?`,
        [id]
      );

      if (sales.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Sale not found",
        });
      }

      const [items] = await db.query(
        `SELECT
          si.*,
          p.product_name,
          p.sku
         FROM sale_items si
         JOIN products p ON si.product_id = p.product_id
         WHERE si.sale_id = ?`,
        [id]
      );

      res.json({
        success: true,
        sale: sales[0],
        items,
      });
    } catch (error) {
      console.error("Sale details error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch sale details",
      });
    }
  });

  // POST: Create new sale
  router.post("/", authMiddleware, async (req, res) => {
    const {
      customer_id,
      invoice_number,
      payment_method,
      items,
    } = req.body;

    if (
      !invoice_number?.trim() ||
      !["Cash", "UPI", "Card"].includes(payment_method) ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid sale details",
      });
    }

    let connection;
    let transactionStarted = false;

    try {
      connection = await db.getConnection();

      await connection.beginTransaction();
      transactionStarted = true;

      // Validate customer
      if (customer_id != null) {
        const [customers] = await connection.query(
          "SELECT customer_id FROM customers WHERE customer_id = ?",
          [customer_id]
        );

        if (customers.length === 0) {
          throw new Error("Customer not found");
        }
      }

      // Validate and combine duplicate products
      const itemMap = new Map();

      for (const item of items) {
        const productId = Number(item.product_id);
        const quantity = Number(item.quantity);

        if (
          !Number.isInteger(productId) ||
          productId <= 0 ||
          !Number.isInteger(quantity) ||
          quantity <= 0
        ) {
          throw new Error("Invalid product ID or quantity");
        }

        itemMap.set(
          productId,
          (itemMap.get(productId) || 0) + quantity
        );
      }

      let totalAmount = 0;
      const saleItems = [];

      // Check stock and calculate total
      for (const [productId, quantity] of itemMap) {
        const [products] = await connection.query(
          `SELECT *
           FROM products
           WHERE product_id = ? AND is_active = 1
           FOR UPDATE`,
          [productId]
        );

        if (products.length === 0) {
          throw new Error(
            `Product ${productId} not found or archived`
          );
        }

        const product = products[0];

        if (Number(product.quantity) < quantity) {
          throw new Error(
            `Insufficient stock for ${product.product_name}. Available: ${product.quantity}`
          );
        }

        const unitPrice = Number(product.selling_price);
        const subtotal = unitPrice * quantity;

        totalAmount += subtotal;

        saleItems.push({
          product_id: productId,
          quantity,
          unit_price: unitPrice,
          subtotal,
        });
      }

      // Create sale record
      const [saleResult] = await connection.query(
        `INSERT INTO sales (
          customer_id,
          user_id,
          invoice_number,
          sale_date,
          total_amount,
          payment_method,
          status
        )
        VALUES (?, ?, ?, NOW(), ?, ?, 'COMPLETED')`,
        [
          customer_id || null,
          req.user.user_id,
          invoice_number.trim(),
          totalAmount,
          payment_method,
        ]
      );

      const saleId = saleResult.insertId;

      // Save sale items and reduce stock
      for (const item of saleItems) {
        await connection.query(
          `INSERT INTO sale_items (
            sale_id,
            product_id,
            quantity,
            unit_price,
            subtotal
          )
          VALUES (?, ?, ?, ?, ?)`,
          [
            saleId,
            item.product_id,
            item.quantity,
            item.unit_price,
            item.subtotal,
          ]
        );

        const [stockUpdateResult] = await connection.query(
          `UPDATE products
           SET quantity = quantity - ?
           WHERE product_id = ? AND is_active = 1`,
          [item.quantity, item.product_id]
        );

        console.log(
          "Stock update result:",
          stockUpdateResult
        );

        if (stockUpdateResult.affectedRows !== 1) {
          throw new Error(
            `Stock update failed for product ID ${item.product_id}`
          );
        }

        // Verify updated stock inside the same transaction
        const [updatedProducts] = await connection.query(
          `SELECT product_name, quantity
           FROM products
           WHERE product_id = ?`,
          [item.product_id]
        );

        console.log(
          "Updated product stock:",
          updatedProducts[0]
        );

        if (updatedProducts.length === 0) {
          throw new Error("Updated product could not be found");
        }

        if (Number(updatedProducts[0].quantity) < 0) {
          throw new Error("Stock cannot become negative");
        }
      }

      await connection.commit();
      transactionStarted = false;

      console.log("Sale transaction committed:", saleId);

      res.status(201).json({
        success: true,
        message: "Sale completed successfully",
        sale_id: saleId,
        invoice_number,
        total_amount: totalAmount,
      });
    } catch (error) {
      if (connection && transactionStarted) {
        await connection.rollback();
      }

      console.error("Create sale error:", error.message);

      res.status(400).json({
        success: false,
        message:
          error.code === "ER_DUP_ENTRY"
            ? "Invoice number already exists"
            : error.message || "Failed to create sale",
      });
    } finally {
      if (connection) {
        connection.release();
      }
    }
  });

  // PATCH: Cancel sale and restore stock
  router.patch("/:id/cancel", authMiddleware, async (req, res) => {
    let connection;
    let transactionStarted = false;

    try {
      connection = await db.getConnection();

      await connection.beginTransaction();
      transactionStarted = true;

      const { id } = req.params;

      const [sales] = await connection.query(
        "SELECT * FROM sales WHERE sale_id = ? FOR UPDATE",
        [id]
      );

      if (sales.length === 0) {
        throw new Error("Sale not found");
      }

      if (sales[0].status === "CANCELLED") {
        throw new Error("Sale is already cancelled");
      }

      const [items] = await connection.query(
        "SELECT * FROM sale_items WHERE sale_id = ?",
        [id]
      );

      for (const item of items) {
        const [restoreResult] = await connection.query(
          `UPDATE products
           SET quantity = quantity + ?
           WHERE product_id = ?`,
          [item.quantity, item.product_id]
        );

        if (restoreResult.affectedRows !== 1) {
          throw new Error(
            `Stock restoration failed for product ID ${item.product_id}`
          );
        }
      }

      await connection.query(
        `UPDATE sales
         SET status = 'CANCELLED'
         WHERE sale_id = ?`,
        [id]
      );

      await connection.commit();
      transactionStarted = false;

      res.json({
        success: true,
        message: "Sale cancelled and stock restored",
      });
    } catch (error) {
      if (connection && transactionStarted) {
        await connection.rollback();
      }

      console.error("Cancel sale error:", error.message);

      res.status(400).json({
        success: false,
        message: error.message || "Failed to cancel sale",
      });
    } finally {
      if (connection) {
        connection.release();
      }
    }
  });

  return router;
};
