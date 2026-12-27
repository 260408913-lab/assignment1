import { useState } from "react";
import ProductList from "./components/ProductList.jsx";

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState("");

  function handleToggleProducts() {
    setShowProducts((prev) => !prev);
  }

  return (
    <main style={{ maxWidth: "640px", margin: "32px auto", fontFamily: "sans-serif" }}>
      <h1>React Product Dashboard</h1>

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="userName">Your Name: </label>
        <input
          id="userName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
        />
      </div>

      <p>Hello, {name}</p>

      <button type="button" onClick={handleToggleProducts}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      {showProducts && <ProductList />}
    </main>
  );
}