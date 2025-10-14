import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-gray-800 dark:bg-gray-900 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 md:px-6">
        <h1 className="text-lg md:text-xl font-bold">NoteX</h1>

        <nav className="flex items-center gap-4 md:gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400 font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/pastes"
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400 font-semibold" : ""
              }`
            }
          >
            Create Note
          </NavLink>

          {/* Dark/Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-700 transition-colors"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
