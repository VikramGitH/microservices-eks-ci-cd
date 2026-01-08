const express = require('express');
const app = express();

app.get('/orders', (req, res) => {
  res.json({ message: "Order Service is running" });
});

app.listen(3000, () => {
  console.log("Order service started on port 3000");
});
