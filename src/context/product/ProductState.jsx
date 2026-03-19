import React, { useEffect, useState } from "react";
import productContext from "./productContext";
import axios from "axios";

export default function ProductState({ children }) {
  let [products, setProducts] = useState(null);
  let [categoryWiseProducts, setCategoryWiseProducts] = useState(null);
  let [filteredProducts, setFilteredProducts] = useState([]);
  let [categories, setCategories] = useState([]);

  async function getProducts() {
    const category = ["reds", "whites", "sparkling", "rose", "dessert", "port"];
    const baseURL = "https://api.sampleapis.com/wines/";
    const responses = await Promise.all(
      category.map((c) => axios.get(baseURL + c))
    );

    const allWines = responses.flatMap((r, i) =>
      r.data.map((item) => ({
        ...item,
        category: category[i],
        price: Math.floor(Math.random() * 50) + 20, 
        description: "A premium crafted wine with rich flavor.", 
      }))
    );
    setProducts(allWines);

    const grouped = Object.fromEntries(
      category.map((cat, i) => [
        cat,
        responses[i].data.map((item) => ({
          ...item,
          category: cat,
          price: Math.floor(Math.random() * 50) + 20,
          description: "A premium crafted wine with rich flavor.",
        })),
      ])
    );
    setCategoryWiseProducts(grouped);
    setProducts(allWines);
    setFilteredProducts(allWines.splice(1650, 100)); 
    setCategories(category);
  }

  function handleCategoryWiseProducts(category) {
    if (products) {
      setFilteredProducts(
        products.filter((p) => p.category === category).slice(0, 100)
      );
    }
  }
  useEffect(() => {
    getProducts();
  }, []);

  useEffect(() => {
    console.log("Grouped products:", categoryWiseProducts);
    console.log("Categories:", categories);
  }, [categoryWiseProducts]);

  return (
    <productContext.Provider
      value={{
        products,
        categories,
        categoryWiseProducts,
        filteredProducts,
        handleCategoryWiseProducts,
      }}>
      {children}
    </productContext.Provider>
  );
}
