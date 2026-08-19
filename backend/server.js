const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "127.0.0.1",
  database: "garage_db",
  password: "Khushi@09",
  port: 5432,
});

// TEST
app.get("/", (req, res) => {
  res.send("Server chal raha hai 👍");
});

// ADD PRODUCT
app.post("/add", async (req, res) => {
  try {
    const { name, quantity, buy_price, sell_price } = req.body;

    const result = await pool.query(
      "INSERT INTO products(name, quantity, buy_price, sell_price) VALUES($1,$2,$3,$4) RETURNING *",
      [name, quantity, buy_price, sell_price]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});

// BILL
app.post("/bill", async (req, res) => {
  try {
    const { name, quantity } = req.body;

    const result = await pool.query(
      "SELECT * FROM products WHERE name=$1",
      [name]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Product not found");
    }

    const product = result.rows[0];
    const total = product.sell_price * quantity;

    res.json({
      product: product.name,
      price: product.sell_price,
      total: total
    });

  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});

app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});