import { useEffect, useState } from "react";
import "../pages/StyleUsuariosAdmin.css";

function UsuariosAdmin() {

    const [usuarios, setUsuarios] = useState([]);

useEffect(() => {

    async function cargarUsuarios() {

    try {

        const response = await fetch("https://localhost:7296/api/Users/pacientes");

        if (!response.ok) {
            throw new Error("No se pudieron cargar los usuarios");
        }

        const data = await response.json();

        console.log("Usuarios:", data);

        setUsuarios(data);

    } catch (error) {

        console.error(error);

    }

}

    cargarUsuarios();

}, []);

    return (

        <div className="usuarios-admin">

            <h2>Usuarios Registrados</h2>

            <table className="tabla-usuarios">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Rol</th>

                    </tr>

                </thead>

                <tbody>

                    {usuarios.length > 0 ? (

                        usuarios.map((usuario) => (

                            <tr key={usuario.idUsuario}>

                                <td>{usuario.idUsuario}</td>
                                <td>{usuario.nombre}</td>
                                <td>{usuario.correo}</td>
                                <td>{usuario.rol}</td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="4">
                                No hay usuarios registrados.
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default UsuariosAdmin;