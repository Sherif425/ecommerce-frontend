import React, { useEffect, useState } from "react";
import api from "../api";

function CategoryList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/categories/")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Categories</h2>
      <ul>
        {categories.map((cat) => (
          <li key={cat.id}>{cat.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryList;
