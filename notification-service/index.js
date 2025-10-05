const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());

// ✅ Enable CORS
app.use(cors());

app.post("/notify", (req, res) => {
  console.log("📢 Notification sent:", req.body);
  res.json({ message: "Notification sent!" });
});

app.listen(5004, () => console.log("✅ Notification Service running on port 5004"));
