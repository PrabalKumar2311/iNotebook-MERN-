const express = require('express');

const router = express.Router();

// Route 1: Create a User using: POST "/api/auth/createuser". No login required
router.get('/', (req, res) => {
  obj = {
    name: "Praballololol",
    age: 240
  }
  res.send(obj);
});

module.exports = router;