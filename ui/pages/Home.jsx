import { useState, useEffect } from "react";
import { Footer, FooterItem } from "../components/Footer";
import { Card } from "../components/Card";
import api from "../api";
import "./Home.css";
import { Filter } from "../components/Filter";
import Boton  from "../components/Boton"
import { Link } from "react-router";

export function Home() {
  const [alojamientos, setAlojamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filtros, setFiltros] = useState({
    ciudad: "",
    pais: "",
    precioMin: "",
    precioMax: "",
    cantHuespedes: "",
    caracteristicas: [],
    moneda: "",
    latitud: "",
    longitud: "",
    radioUbicacionKm: "",
  });

  function actualizarFiltros(nuevosFiltros) {
    console.log(
      "Home - actualizarFiltros - Nuevos filtros recibidos:",
      nuevosFiltros
    );
    console.log("Home - Estado actual de filtros:", filtros);
    setFiltros(nuevosFiltros);
  }

  useEffect(() => {
    console.log("Home - useEffect - Ejecutando con filtros:", filtros);
    setLoading(true);
    setError(null);

    const query = new URLSearchParams();

    if (filtros.ciudad) {
      query.append("ubicacion", filtros.ciudad);
    } else if (filtros.pais) {
      query.append("ubicacion", filtros.pais);
    }

    if (filtros.latitud) query.append("latitud", filtros.latitud);
    if (filtros.longitud) query.append("longitud", filtros.longitud);
    if (filtros.radioUbicacionKm)
      query.append("radioUbicacionKm", filtros.radioUbicacionKm);

    if (filtros.precioMin) query.append("precioMinimo", filtros.precioMin);
    if (filtros.precioMax) query.append("precioMaximo", filtros.precioMax);
    if (filtros.cantHuespedes)
      query.append("cantHuespedes", filtros.cantHuespedes);
    if (filtros.moneda) query.append("moneda", filtros.moneda);

    if (filtros.caracteristicas && filtros.caracteristicas.length > 0) {
      filtros.caracteristicas.forEach((carac) =>
        query.append("caracteristicas", carac)
      );
    }

    const queryString = query.toString();
    const url = queryString
      ? `/alojamientos/filtrar?${queryString}`
      : `/alojamientos/`;
    console.log("Home - useEffect - URL de la petición:", url);

    api
      .get(url)
      .then((res) => {
        console.log("Home - useEffect - Respuesta de la API:", res.data);
        let alojamientosArray = [];
        if (Array.isArray(res.data)) {
          alojamientosArray = res.data;
        } else if (res.data && Array.isArray(res.data.data)) {
          alojamientosArray = res.data.data;
        }
        setAlojamientos(alojamientosArray);
      })
      .catch((err) => {
        console.error("Home - useEffect - Error en la petición:", err);
        setError("No se pudieron cargar los alojamientos.");
      })
      .finally(() => setLoading(false));
  }, [filtros]);

  if (loading) return <p className="loading-text">Cargando alojamientos...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="div-home">
      <header className="home-header">
        {/* <Searchbar placeholder="Buscar" className="home-searchbar"/>  */}
        <Filter
          filtros={filtros}
          onChangeFiltros={actualizarFiltros}
          className=".home-boton-header"
        />
        <Link to="/mis-reservas"> <Boton texto="Mis reservas" className=".home-boton-header"/> </Link>
        <Link to="/mis-alojamientos"> <Boton texto="Mis alojamientos" className=".home-boton-header"/> </Link>
      </header>

      <div className="div-alojamientos">
        {alojamientos.map((aloj) => (
          <Card
            key={aloj.id}
            id={aloj.id}
            nombre={aloj.nombre}
            ciudad={aloj.direccion.ciudad}
            precio={aloj.precioPorNoche}
            moneda={aloj.moneda}
            fotos={aloj.fotos}
            className="home-card-alojamiento"
          />
        ))}
      </div>

      <div className="div-pages">
        <a></a>
      </div>

      <Footer>
        <FooterItem
          iconPath="/ui/resources/github-icon.svg"
          texto="Repositorio"
          link="https://github.com/ddso-utn/tp-cuatrimestral-jueves-manana-ju-ma-grupo-01"
        />
        <FooterItem
          iconPath={"/ui/resources/universidad-icon.svg"}
          texto="Universidad Tecnológica Nacional, FRBA"
        />
      </Footer>
    </div>
  );
}
