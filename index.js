const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

app.post('/shopify-webhook', async (req, res) => {
  const order = req.body;
  console.log(order);
  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
