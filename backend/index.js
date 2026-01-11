const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432
});

app.get("/state", async (req, res) => {
  const result = await pool.query("SELECT * FROM game_state LIMIT 1");

  if (result.rows.length === 0) {
    await pool.query(
      "INSERT INTO game_state (clicks, boost, autoclick) VALUES (0, 1, 0)"
    );
    return res.json({ clicks: 0, boost: 1, autoclick: 0 });
  }

  res.json(result.rows[0]);
});

app.post("/state", async (req, res) => {
  const { clicks, boost, autoclick } = req.body;

  await pool.query(
    "UPDATE game_state SET clicks=$1, boost=$2, autoclick=$3 WHERE id=1",
    [clicks, boost, autoclick]
  );

  res.json({ message: "Saved" });
});

app.listen(3000, () => {console.log("Server running on port 3000"); });