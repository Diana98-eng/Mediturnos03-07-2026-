import "../pages/StyleRegister.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState({
    nombre: "",
    correo: "",
    password: "",
    confirmar: ""
  });
  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };
 const registrar = async (e) => {

    e.preventDefault();

    if (

        usuario.nombre.trim() === "" ||

        usuario.correo.trim() === "" ||

        usuario.password.trim() === "" ||

        usuario.confirmar.trim() === ""

    ) {

        alert("Debe completar todos los campos.");

        return;

    }

    if (usuario.password !== usuario.confirmar) {

        alert("Las contraseñas no coinciden.");

        return;

    }

    try {

        const response = await fetch(

            "https://localhost:7296/api/Users/register",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    nombre: usuario.nombre,

                    correo: usuario.correo,

                    password: usuario.password,

                    rol: "Paciente",

                    especialidad: ""

                })

            }

        );

        if (!response.ok) {

            alert("Error al registrar el usuario.");

            return;

        }

        alert("Usuario registrado correctamente.");

        navigate("/login");

    }
    catch (error) {

        console.error(error);

        alert("No fue posible conectar con el servidor.");

    }

};
  return (
    <div className="re-container">
      <div className="register-card">
        <h2>CREAR CUENTA</h2>
        <p>Completa tus datos para registrarte en MediTurnos.</p>
        <form className="register-form" onSubmit={registrar}>

          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={usuario.nombre}
            onChange={handleChange}
          />
          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={usuario.correo}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={usuario.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmar"
            placeholder="Confirmar contraseña"
            value={usuario.confirmar}
            onChange={handleChange}
          />
          <button type="submit">
            Registrarse
          </button>
        </form>
        <Link to="/" className="back-arrow">
          ← Volver
        </Link>

      </div>

    </div>
  );
}

export default Register;