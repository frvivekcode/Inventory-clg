
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

module.exports = (db) => {
  const router = express.Router();

  // GET: Dashboard statistics (Admin Only)
  router.get("/", authMiddleware, async (req, res) => {
    try {
      const [products] = await db.query(
        "SELECT COUNT(*) AS totalProducts FROM products"
      );

      const [categories] = await db.query(
        "SELECT COUNT(*) AS totalCategories FROM categories"
      );

      const [suppliers] = await db.query(
        "SELECT COUNT(*) AS totalSuppliers FROM suppliers"
      );

      const [customers] = await db.query(
        "SELECT COUNT(*) AS totalCustomers FROM customers"
      );

      const [sales] = await db.query(`
        SELECT
          COUNT(*) AS totalSales,
          COALESCE(SUM(
            CASE WHEN status = 'COMPLETED'
            THEN total_amount ELSE 0 END
          ), 0) AS totalRevenue
        FROM sales
      `);

      const [lowStock] = await db.query(`
        SELECT COUNT(*) AS lowStockProducts
        FROM products
        WHERE quantity <= min_stock_level
      `);

      const [recentSales] = await db.query(`
        SELECT
          s.sale_id,
          s.invoice_number,
          s.total_amount,
          s.sale_date,
          s.status,
          c.customer_name
        FROM sales s
        LEFT JOIN customers c
          ON s.customer_id = c.customer_id
        ORDER BY s.sale_id DESC
        LIMIT 5
      `);

      const [lowStockItems] = await db.query(`
        SELECT
          product_id,
          product_name,
          sku,
          quantity,
          min_stock_level
        FROM products
        WHERE quantity <= min_stock_level
        ORDER BY quantity ASC
        LIMIT 5
      `);

      res.json({
        success: true,
        dashboard: {
          totalProducts: products[0].totalProducts,
          totalCategories: categories[0].totalCategories,
          totalSuppliers: suppliers[0].totalSuppliers,
          totalCustomers: customers[0].totalCustomers,
          totalSales: sales[0].totalSales,
          totalRevenue: sales[0].totalRevenue,
          lowStockProducts: lowStock[0].lowStockProducts,
          recentSales,
          lowStockItems,
        },
      });

    } catch (error) {
      console.error("Dashboard error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to fetch dashboard data",
      });
    }
  });

  return router;
};
