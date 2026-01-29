import React from "react";

export default function SearcBar({ setQuary }) {
  return (
    <>
      <div className="search-container">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input
        
           onChange={e =>{setQuary(e.target.value.toLowerCase())}}
          type="text"
          placeholder="Search for a country..."
          fdprocessedid="6zzhgs"
        />
        
      </div>
    </>
  );
}
