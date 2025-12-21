import { useEffect, useState } from "react";
import API from "../api";
import { createOrder } from "../api";



const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {products.map(p => (
          <div key={p._id} style={{ border: "1px solid #ccc", padding: 10 }}>
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => handlePayment(product.price)}>
              Buy Now
              </button>

          </div>
        ))}
      </div>
    </div>
  );
};

const handlePayment = async (amount) => {
  const { data } = await createOrder(amount);

  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount: data.amount,
    currency: "INR",
    name: "My E-Commerce",
    description: "Test Transaction",
    order_id: data.id,
    handler: function (response) {
      alert("Payment Successful!");
      console.log(response);
    },
  };

  const razorpay = new window.Razorpay(options);
  razorpay.open();
};


export default Products;
