import { useEffect, useState } from "react";
import data from "../data/products.json";
import { ShopContext } from "./shop";

export default function ShopProvider({ children }) {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setQuery(searchInput), 3000);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const submitSearch = () => setQuery(searchInput);
  const applySearch = (value) => {
    setSearchInput(value);
    setQuery(value);
  };
  const resetSearch = () => {
    setSearchInput("");
    setQuery("");
  };

  return (
    <ShopContext.Provider
      value={{
        products: data.products,
        searchInput,
        setSearchInput,
        query,
        submitSearch,
        applySearch,
        resetSearch,
        toast,
        notify: setToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
