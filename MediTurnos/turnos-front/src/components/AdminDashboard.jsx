import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminCards from "../components/AdminCards";
import UsuariosAdmin from "./UsuariosAdmin";
import DoctoresAdmin from "./DoctoresAdmin";
import DisponibilidadAdmin from "./DisponibilidadAdmin";
import CitasAdmin from "./CitasAdmin";
import Carousel from "../components/Carousel";

import "../pages/StyleAdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [vista, setVista] = useState("dashboard");

    useEffect(() => {

        const admin = JSON.parse(
            localStorage.getItem("admin")
        );

        if (!admin) {

            navigate("/admin-login");

        }

    }, [navigate]);

    const cerrarSesion = () => {

    localStorage.removeItem("admin");

    navigate("/", { replace: true });

};
    return (

        <div className="admin-container">

            <AdminSidebar

                cambiarVista={setVista}

                cerrarSesion={cerrarSesion}

            />

            <div className="contenido">

                <Carousel />

                <h1 className="titulo-admin">

                    Panel de Administración

                </h1>

                {vista === "dashboard" && <AdminCards />}

                {vista === "usuarios" && <UsuariosAdmin />}

                {vista === "doctores" && <DoctoresAdmin />}

                {vista === "disponibilidad" && <DisponibilidadAdmin />}

                {vista === "citas" && <CitasAdmin />}

            </div>

        </div>

    );

}

export default AdminDashboard;