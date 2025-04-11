import "./Notificacion.css";
import Boton from "../Boton";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import api from "../../api";

export function Notificacion({
  mensaje = "Mensaje default",
  usuario,
  reserva,
  fechaCreacion,
  leida = false,
  fechaLeida,
}) {
  const [notificacionLeida, setNotificacionLeida] = useState(false);

  function handleMarcarComoLeida() {
    setNotificacionLeida(true);
  }

  return (
    <div
      className={`notificacion-leida-${notificacionLeida} notificacion-container`}
    >
      <p className={`${notificacionLeida ? "light-color" : ""} fecha`}>
        {`${notificacionLeida ? "" : "•"} ${formatDistanceToNow(fechaCreacion, {
          addSuffix: true,
          locale: es,
        })}`}
      </p>
      <p className="mensaje">{mensaje}</p>
      {!notificacionLeida ? (
        <Boton texto="Marcar como leída" onClick={handleMarcarComoLeida} className={"boton-marcar-leida"} />
      ) : (
        <p className="light-color">Leída</p>
      )}
    </div>
  );
}

export function NotificacionAceptarRechazar({
  mensaje = "Mensaje default",
  usuario,
  reserva,
  fechaCreacion,
  leida = false,
  fechaLeida,
  notificacionId,
}) {
  return (
    <Notificacion
      mensaje={
        <div className="div-mensaje-aceptar-rechazar">
          <p>{mensaje}</p>
          <BotoneraAceptarRechazar reserva={reserva} id={notificacionId} />
        </div>
      }
      usuario={usuario}
      reserva={reserva}
      fechaCreacion={fechaCreacion}
      leida={leida}
      fechaLeida={fechaLeida}
    />
  );
}

function BotoneraAceptarRechazar({ reserva, id }) {
  const handleAceptar = () => {
    const nuevoEstado = "CONFIRMADA";

    //pegarle a la api
    api.put(`/reservas/${reserva}/estado`, { nuevoEstado }).catch((err) => {
      console.error("Error al actualizar el estado de la reserva", err);
    });

    api
      .put(
        `/notificaciones/${id}/leer
`,
        { nuevoEstado }
      )
      .catch((err) => {
        console.error("Error al actualizar el estado de la reserva", err);
      });

    document
      .getElementsByClassName("botonera-aceptar-rechazar")
      .item(0)
      .remove(); //oculta la botonera
  };
  function handleRechazar() {
    const nuevoEstado = "RECHAZADA";
    const motivo = prompt("Ingrese el motivo del rechazo");

    //pegarle a la api
    api
      .put(`/reservas/${reserva}/estado`, { nuevoEstado, motivo })
      .catch((err) => {
        console.error("Error al actualizar el estado de la reserva", err);
      });

    api
      .put(
        `/notificaciones/${id}/leer
`,
        { nuevoEstado }
      )
      .catch((err) => {
        console.error("Error al actualizar el estado de la reserva", err);
      });
    //pegarle a la api
    document
      .getElementsByClassName("botonera-aceptar-rechazar")
      .item(0)
      .remove(); //oculta la botonera
  }

  return (
    <div className="botonera-aceptar-rechazar">
      <Boton texto="Aceptar" onClick={handleAceptar} />
      <Boton texto="Rechazar" onClick={handleRechazar} />
    </div>
  );
}
