import { ThemeContext } from "../contexts/ThemeContext";
import { useContext, useEffect, useState } from "react";


export const useTheme = () => useContext(ThemeContext)

