const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: '*' })); // Allow all origins for dev
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;