import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../pages/StyleAgendarCita.css";

function AgendarCita() {

    const navigate = useNavigate();
    const location = useLocation();
    

const datos = location.state;  
    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    const [doctores, setDoctores] = useState([]);

    const [disponibilidades, setDisponibilidades] = useState([]);

    const [fechasDisponibles, setFechasDisponibles] = useState([]);

    const [horasDisponibles, setHorasDisponibles] = useState([]);

    const [cita, setCita] = useState({

    idPaciente: usuario.idUsuario,

    idDoctor: datos?.idDoctor || "",

    fecha: datos?.fecha || "",

    hora: ""

});
    useEffect(() => {

    const cargarDoctores = async () => {

        try {

            const response = await fetch(
                "https://localhost:7296/api/Users/profesionales"
            );

            const data = await response.json();

            setDoctores(data);

        }
        catch (error) {

            console.error(error);

        }

    };

    cargarDoctores();

}, []);
    const handleChange = async (e) => {

        const { name, value } = e.target;

        const nuevaCita = {

            ...cita,

            [name]: value

        };

        setCita(nuevaCita);

        if (name === "idDoctor") {

            try {

                const response = await fetch(

                    "https://localhost:7067/api/Appointments/availability"

                );

                const data = await response.json();

                const disponibilidadDoctor = data.filter(

                    d => d.idDoctor === Number(value)

                );

                setDisponibilidades(disponibilidadDoctor);

                const fechas = [

                    ...new Set(

                        disponibilidadDoctor.map(

                            d => d.fecha.substring(0,10)

                        )

                    )

                ];

                setFechasDisponibles(fechas);

                setHorasDisponibles([]);

                setCita({

                    ...nuevaCita,

                    fecha: "",

                    hora: ""

                });

            }
            catch (error) {

                console.error(error);

            }

        }

       if (name === "fecha") {

    try {

        const disponibilidad = disponibilidades.find(

            d => d.fecha.substring(0,10) === value

        );

        if (!disponibilidad) {

            setHorasDisponibles([]);

            return;

        }

        // Generar todas las horas del rango
        const horas = [];

        let [hora, minuto] = disponibilidad.horaInicio
            .substring(0,5)
            .split(":")
            .map(Number);

        const [horaFin, minutoFin] = disponibilidad.horaFin
            .substring(0,5)
            .split(":")
            .map(Number);

        while (

            hora < horaFin ||

            (hora === horaFin && minuto <= minutoFin)

        ) {

            horas.push(

                `${hora.toString().padStart(2,"0")}:${minuto
                    .toString()
                    .padStart(2,"0")}`

            );

            minuto += 30;

            if (minuto >= 60) {

                minuto = 0;

                hora++;

            }

        }

        // Obtener citas ya registradas
        const response = await fetch(

            "https://localhost:7067/api/Appointments/appointments"

        );

        const citas = await response.json();

        const horasOcupadas = citas

            .filter(

                c =>

                    c.idDoctor === Number(cita.idDoctor) &&

                    c.fecha.substring(0,10) === value &&

                    c.estado.toLowerCase() !== "cancelada"

            )

            .map(

                c => c.hora.substring(0,5)

            );

        const horasLibres = horas.filter(

            h => !horasOcupadas.includes(h)

        );

        setHorasDisponibles(horasLibres);

    }
    catch (error) {

        console.error(error);

    }

}

    };
const guardarCita = async () => {

    if (
        cita.idDoctor === "" ||
        cita.fecha === "" ||
        cita.hora === ""
    ) {
        alert("Debe completar todos los campos.");
        return;
    }

    try {

        // Obtener todas las citas existentes
        const responseCitas = await fetch(
            "https://localhost:7067/api/Appointments/appointments"
        );

        const citasExistentes = await responseCitas.json();

        // Buscar si el médico ya tiene una cita en esa fecha y hora
        const citaDuplicada = citasExistentes.find(c =>

            c.idDoctor === Number(cita.idDoctor) &&

            c.fecha.substring(0, 10) === cita.fecha &&

            c.hora.substring(0, 5) === cita.hora &&

            c.estado.toLowerCase() !== "cancelada"

        );

        if (citaDuplicada) {

            alert("Ese horario ya fue reservado para el médico seleccionado.");

            return;

        }

        const citaEnviar = {

            idPaciente: usuario.idUsuario,

            idDoctor: Number(cita.idDoctor),

            fecha: cita.fecha,

            hora: `${cita.hora}:00`,

            estado: "Pendiente"

        };

        const response = await fetch(

            "https://localhost:7067/api/Appointments/appointment",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(citaEnviar)

            }

        );

        if (!response.ok) {

            const error = await response.text();

            alert(error);

            return;

        }

        alert("Cita registrada correctamente.");

        navigate("/miscitas");

    }
    catch (error) {

        console.error(error);

        alert("Error al registrar la cita.");

    }
    if (datos?.idDoctor) {

    const responseDisponibilidad = await fetch(
        "https://localhost:7067/api/Appointments/availability"
    );

    const dataDisponibilidad = await responseDisponibilidad.json();

    const disponibilidadDoctor = dataDisponibilidad.filter(
        d => d.idDoctor === datos.idDoctor
    );

    setDisponibilidades(disponibilidadDoctor);

    const fechas = [
        ...new Set(
            disponibilidadDoctor.map(
                d => d.fecha.substring(0,10)
            )
        )
    ];

    setFechasDisponibles(fechas);
}

};
    

    return (

        <div className="agendar-container">

            <div className="agendar-card">

                <h2>Agendar Cita</h2>
<div className="paciente-logueado">

    <label>

        Paciente

    </label>

    <input

        type="text"

        value={usuario.nombre}

        disabled

    />

</div>
                
            
                <select
                    name="idDoctor"
                    value={cita.idDoctor}
                    onChange={handleChange}
                >

                    <option value="">
                        Seleccione un médico
                    </option>

                    {doctores.map((doctor) => (

                        <option
                            key={doctor.idUsuario}
                            value={doctor.idUsuario}
                        >

                            {doctor.nombre} - {doctor.especialidad}

                        </option>

                    ))}

                </select>
                <select
    name="fecha"
    value={cita.fecha}
    onChange={handleChange}
>

    <option value="">
        Seleccione una fecha
    </option>

    {fechasDisponibles.map((fecha) => (

        <option value={fecha.substring(0,10)}>
    {fecha.substring(8,10)}/{fecha.substring(5,7)}/{fecha.substring(0,4)}
</option>
    ))}

</select>

<select
    name="hora"
    value={cita.hora}
    onChange={handleChange}
>

    <option value="">
        Seleccione una hora
    </option>

    {horasDisponibles.map((hora) => (

        <option
            key={hora}
            value={hora}
        >
            {hora}
        </option>

    ))}

</select>
                
                <button onClick={guardarCita}>

                    Guardar Cita

                </button>

            </div>

        </div>

    );

}

export default AgendarCita;