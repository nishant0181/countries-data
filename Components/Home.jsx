import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import "../App.css";
import CountriesList from "./CountriesList";
import { useState } from "react";
import {useWindowSize} from "../hooks/useWindowSize"
import { useTheme } from "../hooks/useTheme";

export default function Home() {
  const [quary, setQuary] = useState("");
  const [isDark] = useTheme();
  
  const windowSize = useWindowSize()

  return (
    <>
      <main className={`${isDark && "dark"}`}>
        <div className="search-filter-container">
          <SearchBar setQuary={setQuary} />
          <SelectMenu setQuary={setQuary} />
        </div>

        <h1 style={{ textAlign: "center" }}>{windowSize.width} x {windowSize.height}</h1>

        <CountriesList quary={quary} />
      </main>
    </>
  );
}
