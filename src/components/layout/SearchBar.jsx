import React from "react";
import Icon from "../ui/Icon.jsx";

export default function SearchBar({ query, onQueryChange, onClose }) {
  return (
    <div className="search-bar">
      <Icon name="search" size={19} />
      <input autoFocus value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search Flenzo Culture..." />
      <button onClick={onClose} aria-label="Close search"><Icon name="x" size={18} /></button>
    </div>
  );
}
