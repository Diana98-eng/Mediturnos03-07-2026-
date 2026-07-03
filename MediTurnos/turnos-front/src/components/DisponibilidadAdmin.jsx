import { useEffect, useState } from "react";
import "../pages/StyleDisponibilidadAdmin.css";

function DisponibilidadAdmin() {

    const [doctores, setDoctores] = useState([]);
    const [doctorSeleccionado, setDoctorSeleccionado] = useState(null);
    const [disponibilidades, setDisponibilidades] = useState([]);

    const [nuevaDisponibilidad, setNuevaDisponibilidad] = useState({
        fecha: "",
        horaInicio: "",
        horaFin: ""
    });
    const [editandoId, setEditandoId] = useState(null);

      useEffect(() => {

    const cargarDatos = async () => {

        try {

            const responseDoctores = await fetch("https://localhost:7296/api/Users/profesionales");
            const doctores = await responseDoctores.json();
            setDoctores(doctores);

            const responseDisponibilidades = await fetch("https://localhost:7067/api/Appointments/availability");
            const disponibilidades = await responseDisponibilidades.json();
            setDisponibilidades(disponibilidades);

        }
        catch (error) {

            console.error(error);

        }

    };

    cargarDatos();

}, []);

    function handleChange(e) {

        setNuevaDisponibilidad({

            ...nuevaDisponibilidad,

            [e.target.name]: e.target.value

        });

    }
    async function guardarDisponibilidad() {

    try {
        let response;

if (editandoId) {

    response = await fetch(
        `https://localhost:7067/api/Appointments/availability/${editandoId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idDoctor: doctorSeleccionado.idUsuario,
                fecha: nuevaDisponibilidad.fecha,
                horaInicio: `${nuevaDisponibilidad.horaInicio}:00`,
                horaFin: `${nuevaDisponibilidad.horaFin}:00`
            })
        }
    );

}
else {

    response = await fetch(
        "https://localhost:7067/api/Appointments/availability",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idDoctor: doctorSeleccionado.idUsuario,
                fecha: nuevaDisponibilidad.fecha,
                horaInicio: `${nuevaDisponibilidad.horaInicio}:00`,
                horaFin: `${nuevaDisponibilidad.horaFin}:00`
            })
        }
    );

}
if (response.ok) {

    alert(
        editandoId
            ? "Disponibilidad actualizada correctamente"
            : "Disponibilidad guardada correctamente"
    );

    const responseDisponibilidades = await fetch(
        "https://localhost:7067/api/Appointments/availability"
    );

    const data = await responseDisponibilidades.json();

    setDisponibilidades(data);

    setNuevaDisponibilidad({
        fecha: "",
        horaInicio: "",
        horaFin: ""
    });

    setEditandoId(null);

}
else {

    alert("No se pudo guardar la disponibilidad.");

}

    }
    catch (error) {

        console.error(error);

    }

}
async function eliminarDisponibilidad(id) {

    const confirmar = window.confirm(
        "¿Deseas eliminar esta disponibilidad?"
    );

    if (!confirmar) return;

    try {

        const response = await fetch(
            `https://localhost:7067/api/Appointments/availability/${id}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {

            alert("Disponibilidad eliminada");

            const responseDisponibilidades = await fetch(
                "https://localhost:7067/api/Appointments/availability"
            );

            const data = await responseDisponibilidades.json();

            setDisponibilidades(data);

        }
        else {

            alert("No se pudo eliminar");

        }
        if (response.ok) {

    alert(
        editandoId
            ? "Disponibilidad actualizada correctamente"
            : "Disponibilidad guardada correctamente"
    );

    const responseDisponibilidades = await fetch(
        "https://localhost:7067/api/Appointments/availability"
    );

    const data = await responseDisponibilidades.json();

    setDisponibilidades(data);

    setNuevaDisponibilidad({
        fecha: "",
        horaInicio: "",
        horaFin: ""
    });

    setEditandoId(null);

}
else {

    alert("No se pudo guardar la disponibilidad.");

}

    }
    catch (error) {

        console.error(error);

    }

}
function editarDisponibilidad(disponibilidad) {

    setEditandoId(disponibilidad.idDisponibilidad);

    setNuevaDisponibilidad({

        fecha: disponibilidad.fecha.substring(0, 10),

        horaInicio: disponibilidad.horaInicio.substring(0, 5),

        horaFin: disponibilidad.horaFin.substring(0, 5)

    });

}
return (

    <div className="disponibilidad-admin">

        <h2 className="titulo-disponibilidad">
            Disponibilidad de Médicos
        </h2>

        <div className="contenedor-disponibilidad">

            {/* ===== COLUMNA IZQUIERDA ===== */}

            <div className="lista-doctores">

                {doctores.map((doctor) => (

                    <div className="card-doctor" key={doctor.idUsuario}>

                        <h3>{doctor.nombre}</h3>

                        <p>{doctor.especialidad}</p>

                        <button
                            onClick={() => setDoctorSeleccionado(doctor)}
                        >
                            Ver disponibilidad
                        </button>

                    </div>

                ))}

            </div>

            {/* ===== COLUMNA DERECHA ===== */}

            <div className="panel-disponibilidad">

                {doctorSeleccionado && (

                    <>

                        <h2>
                            Disponibilidad de {doctorSeleccionado.nombre}
                        </h2>

                        {disponibilidades
                            .filter(d => d.idDoctor === doctorSeleccionado.idUsuario)
                            .map(d => (

                                <div
                                    className="card-disponibilidad"
                                    key={d.idDisponibilidad}
                                >

                                    <p>

                                        <strong>Fecha:</strong> {d.fecha.substring(0, 10)}

                                        <br />

                                        <strong>Hora Inicio:</strong> {d.horaInicio}

                                        <br />

                                        <strong>Hora Fin:</strong> {d.horaFin}

                                    </p>

                                    <div className="acciones">

                                        <button
                                            onClick={() => editarDisponibilidad(d)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            onClick={() => eliminarDisponibilidad(d.idDisponibilidad)}
                                        >
                                            Eliminar
                                        </button>

                                    </div>

                                </div>

                            ))}

                        <div className="form-disponibilidad">

                            <h3>

                                {editandoId
                                    ? "Editar disponibilidad"
                                    : "Agregar nueva disponibilidad"}

                            </h3>

                            <input
                                type="date"
                                name="fecha"
                                value={nuevaDisponibilidad.fecha}
                                onChange={handleChange}
                            />

                            <input
                                type="time"
                                name="horaInicio"
                                value={nuevaDisponibilidad.horaInicio}
                                onChange={handleChange}
                            />

                            <input
                                type="time"
                                name="horaFin"
                                value={nuevaDisponibilidad.horaFin}
                                onChange={handleChange}
                            />

                            <button onClick={guardarDisponibilidad}>

                                {editandoId
                                    ? "Actualizar Disponibilidad"
                                    : "Guardar Disponibilidad"}

                            </button>

                        </div>

                    </>

                )}

            </div>

        </div>

    </div>

);
   

}

export default DisponibilidadAdmin;