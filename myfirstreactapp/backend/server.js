const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let dietCharts = [];

// Save diet chart
app.post("/diet", (req, res) => {
  const chart = { id: Date.now(), ...req.body };
  dietCharts.push(chart);
  res.json({ message: "Diet chart saved!", chart });
});

// Get all diet charts
app.get("/diet", (req, res) => {
  res.json(dietCharts);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
