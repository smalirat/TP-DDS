import { useParams } from "react-router";
import { useState, useEffect } from "react";
import api from "../api";
import Boton from "../components/Boton";
import { Carrousel } from "../components/Carrousel";
import Checkout from "../components/Checkout";
import "./AlojamientoDetail.css";
import { useNavigate } from "react-router-dom";
import Atras from "../components/Atras";

export function AlojamientoDetail() {
  const navitate = useNavigate();
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

    api
      .get(`/alojamientos/${id}`)
      .then((res) => {
        setAlojamiento(res.data);
      })
      .catch((err) => {
        console.error("Error al cargar alojamiento:", err);
        setError("No se encontró el alojamiento.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando alojamiento...</p>;
  if (error) return <p>{error}</p>;
  if (!alojamiento) return null;

  function handleShowCheckout() {
    setShowCheckout(!showCheckout);
  }

  function createReservation(fechaInicio, fechaFin, cantHuespedes) {
    console.log("a");
    const huespedReservador = sessionStorage.getItem("email");
    const idAlojamiento = id;

    api
      .post(`/reservas`, {
        fechaInicio,
        fechaFin,
        cantHuespedes,
        huespedReservador,
        idAlojamiento,
      })
      .then((res) => {
        if (res.status == 200) console.log("success");
        navitate("/mis-reservas");
      });
    console.log("b");
  }

  return (
    <>
      <div className="div-alojamiento-detail-page">
        <div className="columna-1">
          <Carrousel
            className="carrousel-alojamiento-detail"
            fotos={alojamiento.fotos}
          />
        </div>
        <div className="columna-2">
          <div className="fila-1 cabecera">
            <Atras className="atras-alojamiento-detail"/>
            <p>{`${alojamiento.direccion.calle} ${alojamiento.direccion.numero}. ${alojamiento.direccion.ciudad} (${alojamiento.direccion.codigoPostal})`}</p>
            <h1 className="nombre-alojamiento">{alojamiento.nombre}</h1>
          </div>

          <div className="fila-2">
            <div className="div-caracteristicas">
              <h4 className="caracteristicas">Características</h4>
              {alojamiento.caracteristicas.map((carac, index) => (
                <p className="caracteristica" key={index}>
                  {carac}
                </p>
              ))}
            </div>
            <div className="div-alquilar">
              <h2 className="precio">{`${alojamiento.precioPorNoche} ${alojamiento.moneda}`}</h2>
              <Boton
                className="boton-alquilar"
                texto="Alquilar"
                onClick={handleShowCheckout}
              />
            </div>
          </div>

          <div className="fila-3">
            <p className="descripcion">{alojamiento.descripcion}</p>
          </div>

          <div className="fila-4">
            <h4 className="anfitrion">Anfitrión</h4>
            <p>
              {(alojamiento.anfitrion?.nombre
                ? alojamiento.anfitrion.nombre
                : "Ocurrio un error al cargar el anfitrion") + ". "}
              <a
                className="contactar"
                href={`mailto:${alojamiento.anfitrion?.email}`}
              >
                Contactar al anfitrión
              </a>
            </p>
          </div>
        </div>
      </div>
      {showCheckout ? (
        <Checkout
          cantMaxHuespedes={alojamiento.cantHuespedesMax}
          showCheckout={handleShowCheckout}
          createReservation={createReservation}
        />
      ) : null}
    </>
  );
}
