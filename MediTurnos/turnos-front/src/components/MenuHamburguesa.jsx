import { useState } from "react";
import { Link } from "react-router-dom";
import "../pages/StyleMenu.css";

function MenuHamburguesa() {
    const [abierto, setAbierto] = useState(false);
    return (
        <div className="menu-container">
            <button
                className="menu-btn"
                onClick={() => setAbierto(!abierto)}
            >☰</button>
            {abierto && (
                <div className="menu-dropdown">
                    <Link to="/admin-login">Administrador</Link>
                </div>
            )}
        </div>
    );
}

export default MenuHamburguesa;