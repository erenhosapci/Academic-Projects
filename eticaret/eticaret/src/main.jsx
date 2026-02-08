import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import "./index.css";

import categories from "../static/categories.json";
import products from "../static/products.json";

// LocalStorage'a örnek veri yükleme
if (!localStorage.getItem("categories")) {
  localStorage.setItem("categories", JSON.stringify(categories));
}
if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(products));
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById("root")
);
