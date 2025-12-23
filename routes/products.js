const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET all products
router.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product by id
router.get("/product/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM products WHERE id=$1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD product
router.post("/product", async (req, res) => {
  const { name, quantity, price } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO products (name, quantity, price) VALUES ($1, $2, $3) RETURNING *",
      [name, quantity, price]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE product
router.put("/product/:id", async (req, res) => {
  const { id } = req.params;
  const { name, quantity, price } = req.body;
  try {
    const result = await pool.query(
      "UPDATE products SET name=$1, quantity=$2, price=$3 WHERE id=$4 RETURNING *",
      [name, quantity, price, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE product
router.delete("/product/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM products WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product deleted", product: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
