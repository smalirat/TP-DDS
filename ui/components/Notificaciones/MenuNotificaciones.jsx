import api from "../../api";
import "./MenuNotificaciones.css";
import { Notificacion, NotificacionAceptarRechazar } from "./Notificacion";
import { useEffect, useState } from "react";

function MenuNotificaciones({ className }) {
  const [notificaciones, setNotificaciones] = useState([]);
  const email = sessionStorage.getItem("email");

  useEffect(() => {
    api
      .get(`/notificaciones/no-leidas/${email}`)
      .then((res) => {
        setNotificaciones(res.data);
      })
      .catch((err) => {
        console.error("Error al cargar las notificaciones", err);
      });
  }, []);

  return (
    <div className={`menu-notificaciones-container ${className}`}>
      {notificaciones.map((notificacion) => (
        <NotificacionAceptarRechazar
          key={notificacion.id}
          mensaje={notificacion.mensaje}
          fechaCreacion={new Date(notificacion.fechaCreacion)}
          leida={notificacion.leida}
          reserva={notificacion.reserva}
          notificacionId={notificacion.id}
        />
      ))}

      {/* <Notificacion mensaje="Notificacion simple" fechaCreacion={new Date()} />
      <Notificacion
        mensaje="Tu solicitud del alojamiento ${} fue aceptada"
        fechaCreacion={new Date()}
      />
      <NotificacionAceptarRechazar
        mensaje={"${} ha solicitado reservar el alojamiento ${}"}
        fechaCreacion={new Date("2024-05-01")}
      />
      <Notificacion
        mensaje="Este es un test para ver cómo funciona una notificación con un nombre muuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuy largo"
        fechaCreacion={new Date("2025-05-01")}
      /> */}
    </div>
  );
}

export default MenuNotificaciones;
