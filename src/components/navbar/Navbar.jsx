import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

import Darkmodetoggle from "../darkmode/Darkmodetoggle";
import { logout } from "../../auth/auth";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="navbar">

            {/* Logo */}

            <div className="logo">

                <h2>📚 My Notes</h2>

            </div>

            {/* Navigation */}

            <div className="navLinks">

                <Link to="/">Home</Link>

                <Link to="/about">About</Link>

                <Darkmodetoggle />

                <button
                    className="logoutBtn"
                    onClick={handleLogout}
                >
                    🚪 Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;