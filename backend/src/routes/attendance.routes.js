const express = require('express');
const router = express.Router();

router.get('/summary', (req, res) => {
  res.json([
    { department: "Computer Science", percentage: 94, presentToday: 142, total: 151 },
    { department: "Mathematics", percentage: 88, presentToday: 88, total: 100 },
    { department: "Humanities", percentage: 91, presentToday: 73, total: 80 },
    { department: "Sciences", percentage: 82, presentToday: 49, total: 60 },
  ]);
});

module.exports = router;
