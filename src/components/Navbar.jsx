const Navbar = ({ role, setRole, theme, setTheme }) => {
  return (
    <div className="navbar">
      <h2>💰 Finance Dashboard</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          className="btn"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;