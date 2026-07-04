import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

import "./Darkmodetoggle.css";

function Darkmodetoggle() {

    const { darkMode, setDarkMode } =
        useContext(ThemeContext);

    return (
        <button
            className="darkBtn"
            onClick={() =>
                setDarkMode(!darkMode)
            }
        >
            {darkMode ? "☀️" : "🌙"}
        </button>
    );
}

export default Darkmodetoggle;