const express = require("express");
const router = express.Router();

const {
  getProducts,
  createProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getProducts);
router.post("/", createProduct);     // 👈 ADD
router.delete("/:id", deleteProduct);

module.exports = router;


