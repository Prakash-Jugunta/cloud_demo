const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors"); // ✅ Import CORS

const app = express();
app.use(cors()); // ✅ Enable CORS for all routes
app.use(express.json());

app.post("/order", async (req, res) => {
  const { product } = req.body;

  try {
    const check = await fetch("http://127.0.0.1:3002/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: product }),
    });
    const result = await check.json();

    if (result.available) {
      await fetch("http://127.0.0.1:3003/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });

      return res.json({ message: "✅ Order placed successfully!" });
    } else {
      return res.json({ message: "❌ Product not available." });
    }
  } catch (err) {
    res.status(500).json({ message: "Error: " + err.message });
  }
});

app.listen(3001, () => console.log("Order Service running on port 3001"));
