import { useState } from "react";
import Header from "./Components/Header";
import "./App.css";
import { Outlet } from "react-router";
import { ThemeContext , ThemeProvider} from "./contexts/ThemeContext";

export default function app() {
  const [isDark, setIsDark] = useState(
    JSON.parse(localStorage.getItem("isDarkMode")),
  );

  return (
   
      <ThemeProvider value={[isDark, setIsDark]}>
      <Header  />
      <Outlet />
      </ ThemeProvider>
  );
}
