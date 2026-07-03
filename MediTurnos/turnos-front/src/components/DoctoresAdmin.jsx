import { useEffect, useState } from "react";
import "../pages/StyleDoctoresAdmin.css";

function DoctoresAdmin() {

    const [doctores, setDoctores] = useState([]);

    const [doctor, setDoctor] = useState({
        nombre: "",
        correo: "",
        password: "",
        especialidad: ""
    });

    useEffect(() => {
        cargarDoctores();
    }, []);

    async function cargarDoctores() {

        const response = await fetch("https://localhost:7296/api/Users/profesionales");

        const data = await response.json();

        setDoctores(data);

    }

    const handleChange = (e) => {

        setDoctor({
            ...doctor,
            [e.target.name]: e.target.value
        });

    };

async function guardarDoctor() {

    try {

        console.log("Doctor:", doctor);

        const response = await fetch("https://localhost:7296/api/Users/doctor", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nombre: doctor.nombre,
                correo: doctor.correo,
                password: doctor.password,
                especialidad: doctor.especialidad,
                 rol: "medico"
})

        });

        console.log("Status:", response.status);

        const texto = await response.text();

        console.log("Respuesta:", texto);

        if (response.ok) {

            alert("Doctor registrado correctamente");

            setDoctor({
                nombre: "",
                correo: "",
                password: "",
                especialidad: ""
            });

            cargarDoctores();

        } else {

            alert("Error:\n" + texto);

        }

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}

    return (

        <div className="doctores-admin">

            <h2>Administración de Doctores</h2>

            <div className="form-doctor">

                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre"
                    value={doctor.nombre}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="correo"
                    placeholder="Correo"
                    value={doctor.correo}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    value={doctor.password}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="especialidad"
                    placeholder="Especialidad"
                    value={doctor.especialidad}
                    onChange={handleChange}
                />

                <button onClick={guardarDoctor}>
                    Agregar Doctor
                </button>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Especialidad</th>

                    </tr>

                </thead>

                <tbody>

                    {doctores.map((doc)=>(

                        <tr key={doc.idUsuario}>

                            <td>{doc.idUsuario}</td>

                            <td>{doc.nombre}</td>
                            
                            <td>{doc.correo}</td>

                            <td>{doc.especialidad}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default DoctoresAdmin;