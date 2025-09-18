import React from "react";
import ProductCard from "./ProductCard";
import "./styles.css";  // import CSS for styling

const App = () => {
  return (
    <div className="container">
      <h2>Products List</h2>
      <div className="products">
        <ProductCard name="Wireless Mouse" price={25.99} inStock={true} />
        <ProductCard name="Keyboard" price={45.5} inStock={false} />
        <ProductCard name="Monitor" price={199.99} inStock={true} />
      </div>
    </div>
  );
};

export default App;