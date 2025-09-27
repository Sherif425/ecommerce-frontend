import React, { useEffect, useState } from "react";
import axios from "axios";

function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/payments/", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => setPayments(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Payments</h2>
      <ul>
        {payments.map((p) => (
          <li key={p.id}>
            Payment #{p.id} - {p.amount} ({p.status})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Payments;
