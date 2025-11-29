import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme, setFont } from "../redux/themeSlice";

const Header1 = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);
  const currentFont = useSelector((state) => state.theme.font);

  const [open, setOpen] = useState(false); 

  const handleClick = () => {
    dispatch(toggleTheme());
  };

  const changeFont = (fontName) => {
    dispatch(setFont(fontName));
    setOpen(false);
  };

  return (
    <header style={{ padding: "20px", display: "flex", justifyContent: "space-between" }}>
      
      <div className="left-logo">📘</div>

      <div className="actions" style={{ display: "flex", alignItems: "center", gap: "20px" }}>

        {}
        <div className="font-selector" style={{ position: "relative" }}>
          <div 
            className="font-logo" 
            style={{ cursor: "pointer" }}
            onClick={() => setOpen(!open)}
          >
            🔤 ▼
          </div>

          {}
          <div
            className="font-dropdown"
            style={{
              position: "absolute",
              top: "30px",
              right: "0",
              background: darkMode ? "#222" : "#fff",
              borderRadius: "8px",
              padding: "10px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(-10px)",
              pointerEvents: open ? "all" : "none",
              transition: "all 0.2s ease",
              zIndex: 20
            }}
          >
            <p onClick={() => changeFont("sans")} style={{ cursor: "pointer", padding: "6px" }}>
              Sans
            </p>

            <p onClick={() => changeFont("serif")} style={{ cursor: "pointer", padding: "6px" }}>
              Serif
            </p>

            <p onClick={() => changeFont("mono")} style={{ cursor: "pointer", padding: "6px" }}>
              Mono
            </p>
          </div>
        </div>

        {}
        <div className="mode-logo" onClick={handleClick} style={{ cursor: "pointer" }}>
          {darkMode ? "☀️" : "🌙"}
        </div>

      </div>
    </header>
  );
};

export default Header1;
