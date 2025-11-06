// App.jsx
import React from "react";
import { SearchProvider } from "./components/searchFilterContext";
import SearchFilter from "./components/searchFilter";

function App() {
  return (
    <SearchProvider>
      <SearchFilter />
    </SearchProvider>
  );
}

export default App;
