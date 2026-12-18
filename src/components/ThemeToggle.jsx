import { Moon, Sun } from "lucide-react";
import useTheme from "../hooks/useTheme";
import "./ThemeToggle.css";

function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <Sun className="theme-toggle__glyph theme-toggle__glyph--sun" size={14} />
        <Moon className="theme-toggle__glyph theme-toggle__glyph--moon" size={14} />
        <span className="theme-toggle__thumb">
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </span>
      </span>
    </button>
  );
}

export default ThemeToggle;
