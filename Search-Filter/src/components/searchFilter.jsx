import React, { useContext, useEffect, useState } from "react";
import { SearchContext } from "./searchFilterContext";

export default function SearchFilter() {
  let {
    data,

    searchProducts,
    setSearchProducts,
    setProductList,
    productList,
  } = useContext(SearchContext);
  let [filterCategory, setFilterCategory] = useState("allCategory");
  let [filterPrice, setFilterPrice] = useState("allPrices");

  let handleSearch = (e) => {
    setSearchProducts(e.target.value);

    if (searchProducts) {
      let product = data.filter((item) =>
        item.name.toLowerCase().includes(searchProducts.toLowerCase())
      );
      setProductList(product);
    } else {
      setProductList(data);
    }
  };

  function categoryFilter() {
    if (filterCategory !== "allCategory") {
      let filterProducts = data.filter(
        (item) => item.category === filterCategory
      );
      return setProductList(filterProducts);
    } else {
      return setProductList(data);
    }
  }

  function priceFilter() {
    let filtered = data;

    if (filterPrice === "low") {
      filtered = data.filter((item) => item.price < 1000);
    } else if (filterPrice === "mid") {
      filtered = data.filter(
        (item) => item.price >= 1000 && item.price <= 3000
      );
    } else if (filterPrice === "high") {
      filtered = data.filter((item) => item.price > 3000);
    } else {
      filtered = data;
    }

    setProductList(filtered);
  }

  useEffect(() => {
    categoryFilter();
  }, [filterCategory, filterPrice]);

  useEffect(() => {
    priceFilter();
  }, [filterPrice, filterCategory]);

  return (
    <main className="h-screen w-screen m-auto flex flex-col items-center mt-10">
      <h1 className="mb-20">Search & Filter Products</h1>

      <section className="flex justify-center my-3">
        <input
          className="w-[255px] rounded-2xl"
          type="text"
          placeholder="Search Products"
          value={searchProducts}
          onChange={(e) => setSearchProducts(e.target.value)}
        />
        <button
          className="ml-1.5 rounded-2xl cursor-pointer"
          onClick={handleSearch}
        >
          Search
        </button>
      </section>

      <section className="flex justify-start items-center my-5 ml-5 mb-10">
        <div className="flex justify-evenly items-center w-[400px]">
          <h3>Filter:</h3>

          <select
            name="category"
            className="p-1.5 cursor-pointer"
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="allCategory">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
            <option value="Fitness">Fitness</option>
          </select>

          <select
            name="price"
            className="p-1.5 cursor-pointer"
            onChange={(e) => setFilterPrice(e.target.value)}
          >
            <option value="allPrices">All Prices</option>
            <option value="low">Below ₹1000</option>
            <option value="mid">₹1000–₹3000</option>
            <option value="high">Above ₹3000</option>
          </select>
        </div>
      </section>

      <section className="grid grid-cols-3 mt-10">
        {productList ? (
          productList.map((item) => (
            <div
              className="m-5 cursor-pointer rounded-2xl flex justify-center items-center flex-col border border-gray-300 p-1"
              key={item.id}
            >
              <img
                className="w-[200px] h-[200px] rounded-2xl object-cover object-center"
                src={item.image}
                alt="pic"
              />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
            </div>
          ))
        ) : (
          <p>No Products Available</p>
        )}
      </section>
    </main>
  );
}
