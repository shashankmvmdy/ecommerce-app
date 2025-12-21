import { useEffect, useState } from "react";
import API from "../api";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const loadProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const addProduct = async (e) => {
    e.preventDefault();

    await API.post("/products", {
      name,
      price,
      image,
    });

    setName("");
    setPrice("");
    setImage("");
    loadProducts();
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    loadProducts();
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      <form onSubmit={addProduct} style={{ marginBottom: 20 }}>
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <button type="submit">Add Product</button>
      </form>

      {products.map((p) => (
        <div key={p._id} style={{ marginBottom: 10 }}>
          <strong>{p.name}</strong> — ₹{p.price}
          <button
            onClick={() => deleteProduct(p._id)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
