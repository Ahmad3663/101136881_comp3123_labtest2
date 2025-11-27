import React, { useState } from "react";

const SearchBar = ({ onSearch, initialCity }) => {
  const [value, setValue] = useState(initialCity || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSearch(value.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        placeholder="Search city (e.g., Toronto, London, Tokyo)"
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
