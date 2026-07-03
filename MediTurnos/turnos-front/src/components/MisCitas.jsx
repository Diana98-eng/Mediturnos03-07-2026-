import { useEffect, useState } from "react";
import "../pages/StyleMisCitas.css";

function MisCitas() {
  const [citas, setCitas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const usuario = JSON.parse(
    localStorage.getItem("usuario")
);
  useEffect(() => {

    const cargarDatos = async () => {

        try {

            // Cargar citas
            const responseCitas = await fetch(
                "https://localhost:7067/api/Appointments/appointments"
            );

            const dataCitas = await responseCitas.json();

            const misCitas = dataCitas.filter(
                c => c.idPaciente === usuario.idUsuario
            );

            setCitas(misCitas);

            // Cargar usuarios
            const responseUsuarios = await fetch(
                "https://localhost:7296/api/Users"
            );

            const dataUsuarios = await responseUsuarios.json();

            setUsuarios(dataUsuarios);

        }
        catch (error) {

            console.error(error);

        }

    };

    cargarDatos();

}, []);
  return (
    <div className="miscitas-container">
      <h1>Mis Citas</h1>
      <table>
        <thead>

    <tr>

        <th>Id</th>

        <th>Paciente</th>

        <th>Médico</th>

        <th>Fecha</th>

        <th>Hora</th>

        <th>Estado</th>

    </tr>

</thead>
       <tbody>

    {citas.map((cita) => {

        const paciente = usuarios.find(
            u => u.idUsuario === cita.idPaciente
        );

        const doctor = usuarios.find(
            u => u.idUsuario === cita.idDoctor
        );

        return (

            <tr key={cita.idCita}>

                <td>{cita.idCita}</td>

                <td>
                    {paciente ? paciente.nombre : "No encontrado"}
                </td>

                <td>
                    {doctor ? doctor.nombre : "No encontrado"}
                </td>

                <td>
                    {new Date(cita.fecha).toLocaleDateString()}
                </td>

                <td>
                    {cita.hora.substring(0,5)}
                </td>

                <td>{cita.estado}</td>

            </tr>

        );

    })}

</tbody>
      </table>
    </div>
  );
}

export default MisCitas;