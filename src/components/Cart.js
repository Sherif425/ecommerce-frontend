import React, { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/orders/cart/", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => setCart(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>{item.product.name} x {item.quantity}</li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;
