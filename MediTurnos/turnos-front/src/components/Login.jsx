import "../pages/StyleLongi.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

    const navigate = useNavigate();

    const [login, setLogin] = useState({

        correo: "",
        password: ""

    });

    const handleChange = (e) => {

        setLogin({

            ...login,

            [e.target.name]: e.target.value

        });

    };

    const iniciarSesion = async (e) => {

        e.preventDefault();

        if (

            login.correo.trim() === "" ||

            login.password.trim() === ""

        ) {

            alert("Debe completar todos los campos.");

            return;

        }

        try {

            const response = await fetch(

                "https://localhost:7296/api/Users"

            );

            const usuarios = await response.json();

            const usuario = usuarios.find(

                u =>

                    u.correo.toLowerCase() === login.correo.toLowerCase()

                    &&

                    u.password === login.password

            );

            if (!usuario) {

                alert("Correo o contraseña incorrectos.");

                return;

            }

            localStorage.setItem(

                "usuario",

                JSON.stringify(usuario)

            );

            alert(`Bienvenido ${usuario.nombre}`);

            navigate("/dashboard");

        }
        catch (error) {

            console.error(error);

            alert("Error al iniciar sesión.");

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h2>Bienvenido De Nuevo</h2>

                <p>

                    Ingresa tus datos para acceder a tu cuenta.

                </p>

                <form

                    className="login-form"

                    onSubmit={iniciarSesion}

                >

                    <input

                        type="email"

                        name="correo"

                        placeholder="Correo electrónico"

                        value={login.correo}

                        onChange={handleChange}

                    />

                    <input

                        type="password"

                        name="password"

                        placeholder="Contraseña"

                        value={login.password}

                        onChange={handleChange}

                    />

                    <button type="submit">

                        Iniciar Sesión

                    </button>

                    <Link
                        to="/"
                        className="back-arrow"
                    >

                        ← Volver

                    </Link>

                </form>

            </div>

        </div>

    );

}

export default Login;