import React, { createContext,useContext, useEffect, useState } from "react";
const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

 const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Get theme from local storage or default to 'light'
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  // ✅ Safe localStorage + SSR handling
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("LocalStorage error:", error);
    }
  }, []);
  // Update HTML `class` and localStorage when `theme` changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.error("LocalStorage write error:", error);
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error("useTheme must be used inside ThemeProvider");
//   }
//   return context;
// };
export default ThemeProvider;

