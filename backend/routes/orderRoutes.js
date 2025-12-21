const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { createOrder, saveOrder } = require("../controllers/orderController");

router.post("/create", auth, createOrder);
router.post("/", auth, saveOrder);

module.exports = router;

