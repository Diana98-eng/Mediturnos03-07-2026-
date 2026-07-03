import "../pages/StyleAdminDashboard.css";

function AdminSidebar({ cambiarVista, cerrarSesion }) {

    return (

        <div className="sidebar">

            <h2>MediTurnos</h2>

            <button onClick={() => cambiarVista("usuarios")}>
                Pacientes
            </button>

            <button onClick={() => cambiarVista("doctores")}>
                Doctores
            </button>

            <button onClick={() => cambiarVista("disponibilidad")}>
                Disponibilidad
            </button>

            <button onClick={() => cambiarVista("citas")}>
                Citas
            </button>

            <button onClick={cerrarSesion}>
                Cerrar sesión
            </button>

        </div>

    );

}

export default AdminSidebar;