const Product = require("../models/Product");

// GET all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE a product
const createProduct = async (req, res) => {
  const { name, price, image } = req.body;

  const product = new Product({
    name,
    price,
    image,
  });

  const saved = await product.save();
  res.status(201).json(saved);
};
// DELETE products
const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

// SEED products (optional)
const seedProducts = async (req, res) => {
  try {
    await Product.deleteMany();

    const products = await Product.insertMany([
      {
        name: "iPhone 15",
        price: 79999,
        image: "https://via.placeholder.com/150"
      },
      {
        name: "MacBook Pro",
        price: 159999,
        image: "https://via.placeholder.com/150"
      }
    ]);

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  createProduct,
  deleteProduct,
  seedProducts
};


