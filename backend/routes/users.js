const express = require('express');
const router = express.Router();

// Prototype user route
router.get('/', (req, res) => {
  res.json([{id:1, name:'Test User'}]);
});

module.exports = router;
