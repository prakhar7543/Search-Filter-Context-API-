import { createContext, useEffect, useState } from "react";
import React from "react";


export const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 899,
    image: "https://picsum.photos/id/180/500/300"
  },
  {
    id: 2,
    name: "Bluetooth Headphones",
    category: "Electronics",
    price: 1999,
    image: "https://picsum.photos/id/1062/500/300"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 2499,
    image: "https://picsum.photos/id/1027/500/300"
  },
  {
    id: 4,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 799,
    image: "https://picsum.photos/id/1025/500/300"
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 499,
    image: "https://picsum.photos/id/1036/500/300"
  },
  {
    id: 6,
    name: "Wooden Study Table",
    category: "Home",
    price: 4999,
    image: "https://picsum.photos/id/1056/500/300"
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Electronics",
    price: 2999,
    image: "https://picsum.photos/id/1041/500/300"
  },
  {
    id: 8,
    name: "Yoga Mat",
    category: "Fitness",
    price: 1199,
    image: "https://picsum.photos/id/1011/500/300"
  },
  {
    id: 9,
    name: "Dumbbell Set",
    category: "Fitness",
    price: 2599,
    image: "https://picsum.photos/id/1005/500/300"
  },
  {
    id: 10,
    name: "Table Lamp",
    category: "Home",
    price: 1299,
    image: "https://picsum.photos/id/1060/500/300"
  }
];



export const SearchContext = createContext();

export function SearchProvider({ children }) {
  let [data, setData] = useState([]);
  let [productList, setProductList] = useState([]);
  let [searchProducts, setSearchProducts] = useState("");

  useEffect(() => {
    setData(products);
    setProductList(products);
  }, []);

  return (
    <SearchContext.Provider value={{ data, setData, searchProducts, setSearchProducts, setProductList, productList }}>
      {children}
    </SearchContext.Provider>
  );
}
