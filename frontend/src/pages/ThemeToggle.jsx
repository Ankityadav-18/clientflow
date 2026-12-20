export default function ThemeToggle({ dark, onToggle }) {
  return (
    <div className="toggle-container">
      <button
        className={`theme-toggle ${dark ? "active" : ""}`}
        onClick={onToggle}
        aria-label="Toggle theme"
      >
        <span className="toggle-icon sun">☀️</span>
        <span className="toggle-icon particles">✣</span>
        <span className="toggle-icon moon">☾</span>
        <span className="toggle-knob">{dark ? "☾" : "☀️"}</span>
      </button>
    </div>
  );
}