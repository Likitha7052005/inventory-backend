const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let inventory = [];

app.post("/inventory", (req, res) => {
  const item = {
    id: Date.now(),
    name: req.body.name,
    quantity: req.body.quantity,
    minThreshold: req.body.minThreshold,
  };
  inventory.push(item);
  res.json(item);
});

app.get("/inventory", (req, res) => {
  res.json(inventory);
});

app.put("/inventory/:id", (req, res) => {
  inventory = inventory.map((item) =>
    item.id == req.params.id ? { ...item, ...req.body } : item
  );
  res.json({ success: true });
});

const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



