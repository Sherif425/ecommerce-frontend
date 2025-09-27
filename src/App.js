import React from "react";
import LoginForm from "./components/LoginForm";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div>
      <h1>My E-commerce Frontend</h1>
      <LoginForm />
      <CategoryList />
      <ProductList />
    </div>
  );
}

export default App;
