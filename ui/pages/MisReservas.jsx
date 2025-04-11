import { Link } from "react-router";
import "./MisReservas.css";
import api from "../api";
import { useEffect, useState } from "react";
import { EstadoReserva } from "../../airbinb/models/entities/EstadoReserva";
import Atras from "../components/Atras";

function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [alojamientos, setAlojamientos] = useState({});

  useEffect(() => {
    const email = sessionStorage.getItem("email");

    api.get(`usuarios/${email}/reservas/`).then((res) => {
      const reservas = res.data;
      setReservas(reservas);

      // Buscar alojamientos por id
      const promises = reservas.map((reserva) =>
        api.get(`/alojamientos/${reserva.alojamientoId}`).then((res) => ({
          id: reserva.alojamientoId,
          data: res.data,
        }))
      );

      Promise.all(promises).then((results) => {
        const alojamientosMap = {};
        results.forEach(({ id, data }) => {
          alojamientosMap[id] = data;
        });
        setAlojamientos(alojamientosMap);
      });
    });
  }, []);

  return (
    <div className="mis-reservas-page-container">
      <Atras/>
      <h1>Mis reservas</h1>
      {reservas.length == 0 ? (
        <p>
          Todavía no reservaste ningún alojamiento,{" "}
          <Link to={"/home"}>¡reservá uno ahora!</Link>
        </p>
      ) : (
        <table className="tabla-reservas">
          {reservas.map((reserva) => {
            const alojamiento = alojamientos[reserva.alojamientoId];
            console.log(alojamiento);

            return (
              <Link
                key={reserva.id}
                to={`/alojamientos/${reserva.alojamientoId}`}
                className="mis-reservas-link"
              >
                <tr className="reserva">
                  {alojamiento && (
                    <>
                      {alojamiento.fotos && (
                        <img
                          className="foto-alojamiento-reserva"
                          src={alojamiento.fotos[0]}
                          alt="Foto del alojamiento"
                        />
                      )}
                      <h2 className="nombre-alojamiento-reserva">
                        {alojamiento.nombre}
                      </h2>
                    </>
                  )}
                  <p className={`estado-reserva-${reserva.estado} estado-reserva`}>{reserva.estado}</p>
                </tr>
              </Link>
            );
          })}
        </table>
      )}
    </div>
  );
}

export default MisReservas;
