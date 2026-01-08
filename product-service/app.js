const express = require('express');
const app = express();

app.get('/products', (req, res) => {
  res.json({ message: "Product Service is running" });
});

app.listen(3000, () => {
  console.log("Product service started on port 3000");
});
