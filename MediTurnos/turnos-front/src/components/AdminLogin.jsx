import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/StyleAdminLogin.css";

function AdminLogin() {

    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");

    const [password, setPassword] = useState("");

    const ingresar = (e) => {

        e.preventDefault();

        if (correo.trim() === "") {

            alert("Ingrese el correo.");

            return;

        }

        if (password.trim() === "") {

            alert("Ingrese la contraseña.");

            return;

        }

        if (

            correo === "admin@mediturnos.com" &&

            password === "12345"

        ) {

            // Guardar sesión del administrador
            localStorage.setItem(
                "admin",
                JSON.stringify({
                    correo: correo,
                    rol: "Administrador"
                })
            );

            navigate("/admin");

        }
        else {

            alert("Credenciales incorrectas.");

        }

    };

    return (

        <div className="admin-login-container">

            <div className="admin-login-card">

                <h2>
                    Administrador
                </h2>

                <form onSubmit={ingresar}>

                    <input
                        type="email"
                        placeholder="Correo"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">

                        Ingresar

                    </button>

                </form>

            </div>

        </div>

    );

}

export default AdminLogin;