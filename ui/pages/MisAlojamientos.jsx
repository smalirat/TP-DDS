import { Link } from "react-router";
import Boton from "../components/Boton";
import "./MisAlojamientos.css";
import "../../airbinb/models/entities/EstadoReserva";
import { EstadoReserva } from "../../airbinb/models/entities/EstadoReserva";
import { useEffect, useState } from "react";
import api from "../api";
import Atras from "../components/Atras";

function MisAlojamientos() {
  const [alojamientos, setAlojamientos] = useState([]);

  useEffect(() => {
    api
      .get(`/alojamientos/`)
      .then((res) => {
        const alojamientos = res.data;
        console.log(alojamientos);
        setAlojamientos(
          alojamientos.filter((alojamiento) => {
            return (
              alojamiento.anfitrion !== null &&
              alojamiento.anfitrion.email === sessionStorage.getItem("email")
            );
          })
        );
      })
      .catch((err) => {
        console.error("Error al cargar alojamientos:", err);
      });
  }, []);

  function handleCancelarReserva(e, reserva) {
    e.preventDefault(); //NO BORRAR. es para que no lo afecte el <Link> de react-router al presionarlo
    const nuevoEstado = "CANCELADA";
    const motivo = prompt("¿Por qué estás cancelando la reserva?");

    //pegarle a la api
    api
      .put(`/reservas/${reserva}/estado`, { nuevoEstado, motivo })
      .then((res) => {
        alert("Reserva cancelada exitosamente");
      })
      .catch((err) => {
        console.error("Error al actualizar el estado de la reserva", err);
        alert("Error al cancelar la reserva. Intente nuevamente más tarde.");
      });
  }

  return (
    <div className="mis-alojamientos-page-container">
      <Atras className="atras-alojamiento-detail"/>
      <h1>Mis alojamientos</h1>
      {alojamientos.length == 0 ? (
        <p>
          Todavía no registraste ningún alojamiento,{" "}
          <Link to={"/home"}>¡registrá uno ahora!</Link>
        </p>
      ) : (
        <table className="tabla-mis-alojamientos">
          {alojamientos.map((alojamiento) => {
            return (
              <Link
                to={`/alojamientos/${alojamiento.id}`}
                className="mis-alojamientos-link"
              >
                <tr className="alojamiento">
                  <img
                    className="foto-alojamiento-mis-alojamientos"
                    src={alojamiento.fotos[0]}
                  ></img>
                  <h2 className="nombre-alojamiento-mis-alojamientos">
                    {alojamiento.nombre}
                  </h2>
                  <div className="contenedor-reservas-mis-alojamientos">
                    {alojamiento.reservas.map((reserva, index) => {
                      return (
                        <p className="reserva-mis-alojamientos">
                          Reserva {index + 1}
                          {reserva.estado !== EstadoReserva.CANCELADA ? (
                            <Boton
                              texto="Cancelar"
                              onClick={(e) =>
                                handleCancelarReserva(e, reserva.id)
                              }
                            />
                          ) : (
                            <p className="p-cancelada-mis-alojamientos">Cancelada</p>
                          )}
                        </p>
                      );
                    })}
                  </div>
                </tr>
              </Link>
            );
          })}
        </table>
      )}
    </div>
  );
}

export default MisAlojamientos;
