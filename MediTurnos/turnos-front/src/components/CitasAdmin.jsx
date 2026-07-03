import { useEffect, useState } from "react";
import "../pages/StyleCitasAdmin.css";

function CitasAdmin() {

    const [citas, setCitas] = useState([]);
    const [usuarios, setUsuarios] = useState([]);

    const pendientes = citas.filter(
        cita => cita.estado.toLowerCase() === "pendiente"
    );

    const confirmadas = citas.filter(
        cita => cita.estado.toLowerCase() === "confirmada"
    );

    const canceladas = citas.filter(
        cita => cita.estado.toLowerCase() === "cancelada"
    );

    useEffect(() => {

        cargarDatos();

    }, []);

    async function cargarDatos() {

        try {

            const responseCitas = await fetch(
                "https://localhost:7067/api/Appointments/appointments"
            );

            const dataCitas = await responseCitas.json();

            setCitas(dataCitas);

            const responseUsuarios = await fetch(
                "https://localhost:7296/api/Users"
            );

            const dataUsuarios = await responseUsuarios.json();

            setUsuarios(dataUsuarios);

        }
        catch (error) {

            console.error(error);

        }

    }

    async function confirmarCita(id) {

        try {

            const response = await fetch(

                `https://localhost:7067/api/Appointments/${id}/confirm`,

                {

                    method: "PUT"

                }

            );

            if (response.ok) {

                cargarDatos();

            }

        }
        catch (error) {

            console.error(error);

        }

    }

    async function cancelarCita(id) {

        const confirmar = window.confirm(
            "¿Desea cancelar esta cita?"
        );

        if (!confirmar) return;

        try {

            const response = await fetch(

                `https://localhost:7067/api/Appointments/${id}/cancel`,

                {

                    method: "PUT"

                }

            );

            if (response.ok) {

                cargarDatos();

            }

        }
        catch (error) {

            console.error(error);

        }

    }
    function renderizarTarjeta(cita, mostrarBotones = false) {

    const paciente = usuarios.find(
        u => u.idUsuario === cita.idPaciente
    );

    const doctor = usuarios.find(
        u => u.idUsuario === cita.idDoctor
    );

   const estadoClase =
    cita.estado.toLowerCase() === "pendiente"
        ? "estado-pendiente"
        : cita.estado.toLowerCase() === "confirmada"
        ? "estado-confirmada"
        : "estado-cancelada";

    return (

        <div
            key={cita.idCita}
            className="card-cita"
        >

            <div className="info-cita">

                <div className="item-cita">

                    <span className="titulo-item">
                        👤 Paciente
                    </span>

                    <span className="valor-item">
                        {paciente ? paciente.nombre : "No encontrado"}
                    </span>

                </div>

                <div className="item-cita">

                    <span className="titulo-item">
                        👨‍⚕️ Médico
                    </span>

                    <span className="valor-item">
                        {doctor ? doctor.nombre : "No encontrado"}
                    </span>

                </div>

                <div className="item-cita">

                    <span className="titulo-item">
                        📅 Fecha
                    </span>

                    <span className="valor-item">
                        {new Date(cita.fecha).toLocaleDateString()}
                    </span>

                </div>

                <div className="item-cita">

                    <span className="titulo-item">
                        🕘 Hora
                    </span>

                    <span className="valor-item">
                        {cita.hora.substring(0,5)}
                    </span>

                </div>

                <div className="item-cita">

                    <span className="titulo-item">
                        Estado
                    </span>

                    <span className={estadoClase}>
                        {cita.estado}
                    </span>

                </div>

            </div>

            {mostrarBotones && (

                <div className="acciones-cita">

                    <button
                        onClick={() => confirmarCita(cita.idCita)}
                    >
                        Confirmar
                    </button>

                    <button
                        onClick={() => cancelarCita(cita.idCita)}
                    >
                        Cancelar
                    </button>

                </div>

            )}

        </div>

    );

}
return (

    <div className="citas-admin">

        <h1 className="titulo-citas">
            Administración de Citas
        </h1>

        <div className="dashboard-citas">

            <div className="card-dashboard pendientes">

                <h3>📋 Pendientes</h3>

                <h2>{pendientes.length}</h2>

            </div>

            <div className="card-dashboard confirmadas">

                <h3>✅ Confirmadas</h3>

                <h2>{confirmadas.length}</h2>

            </div>

            <div className="card-dashboard canceladas">

                <h3>❌ Canceladas</h3>

                <h2>{canceladas.length}</h2>

            </div>

        </div>

        <section className="seccion-citas">

            <h2 className="titulo-seccion">
                📋 Citas Pendientes
            </h2>

            {

                pendientes.length > 0

                    ? pendientes.map(cita =>
                        renderizarTarjeta(cita, true)
                    )

                    : <p className="sin-registros">
                        No hay citas pendientes.
                    </p>

            }

        </section>

        <section className="seccion-citas">

            <h2 className="titulo-seccion">
                ✅ Citas Confirmadas
            </h2>

            {

                confirmadas.length > 0

                    ? confirmadas.map(cita =>
                        renderizarTarjeta(cita)
                    )

                    : <p className="sin-registros">
                        No hay citas confirmadas.
                    </p>

            }

        </section>

        <section className="seccion-citas">

            <h2 className="titulo-seccion">
                ❌ Citas Canceladas
            </h2>

            {

                canceladas.length > 0

                    ? canceladas.map(cita =>
                        renderizarTarjeta(cita)
                    )

                    : <p className="sin-registros">
                        No hay citas canceladas.
                    </p>

            }

        </section>

    </div>

);

}

export default CitasAdmin;


