const express = require("express");
const router = express.Router();
const { seedProducts } = require("../controllers/productController");

const {
  getProducts,
  createProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getProducts);
router.post("/", createProduct);     // 👈 ADD
router.delete("/:id", deleteProduct);
router.post("/seed", seedProducts);


module.exports = router;


