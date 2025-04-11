import "./Card.css";
import { Carrousel } from "./Carrousel";
import { Link } from "react-router";

export function Card({
  id,
  nombre,
  ciudad = "Ciudad",
  precio = "precio",
  moneda = "moneda",
  fotos = [],
  className,
}) {
  return (
    <>
      <Link to={`/alojamientos/${id}`} className="link-card">
        <div className={`card-div ${className}`}>
          <div className="card-div-textos">
            <div className="card-div-cabecera">
              <h2 className="card-nombre card-texto">{nombre}</h2>
              <p className="card-ciudad card-texto">{ciudad}</p>
            </div>
          </div>
          <Carrousel className="card-carrousel" fotos={fotos} />
          <div className="card-div-textos">
            <div className="card-div-precio">
              <h2 className="card-precio card-texto">{precio}</h2>
              <p className="card-moneda card-texto">
                {moneda == "PESO_ARG" ? "$" : "U$D"}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
