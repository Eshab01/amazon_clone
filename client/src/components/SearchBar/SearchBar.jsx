import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <input
        className="searchbar__input"
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search products"
      />
      <button className="searchbar__btn" type="submit" aria-label="Search">
        🔍
      </button>
    </form>
  );
}
