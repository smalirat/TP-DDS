import "react-datepicker/dist/react-datepicker.css";
import "./Checkout.css";
import Boton from "./Boton";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { useParams } from "react-router-dom";
import api from "../api";

function Checkout({ cantMaxHuespedes, showCheckout, createReservation }) {
  const { id } = useParams();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [diasOcupados, setDiasOcupados] = useState([]);
  const [cantidad, setCantidad] = useState(null);
  const [alquilerBloqueado, setAlquilerBloqueado] = useState(true);

  const [mesActual, setMesActual] = useState(new Date());

  useEffect(() => {
    const mes = mesActual.getMonth() + 1;
    const anio = mesActual.getFullYear();

    api
      .post(`/alojamientos/${id}/dias`, { mes, anio })
      .then((res) => {
        const ocupados = res.data.map((d) => new Date(d));
        setDiasOcupados(ocupados);
      })
      .catch((err) => {
        console.error("Error al cargar días ocupados", err);
      });
  }, [id, mesActual]);

  function handleChange([start, end]) {
    setStartDate(start);
    setEndDate(end);

    if (start && end && cantidad > 0 && cantidad <= cantMaxHuespedes) {
      setAlquilerBloqueado(false);
    } else {
      setAlquilerBloqueado(true);
    }
  }

  function handleCantidadChange(e) {
    const cant = parseInt(e.target.value);
    setCantidad(cant);

    if (startDate && endDate && cant > 0 && cant <= cantMaxHuespedes) {
      setAlquilerBloqueado(false);
    } else {
      setAlquilerBloqueado(true);
    }
  }

  function handleMonthChange(date) {
    setMesActual(date);
  }

  function handleConfirmarCheckout() {
    console.log("Reserva confirmada:", startDate, endDate, cantidad);
    createReservation(startDate, endDate, cantidad);
    showCheckout();
  }

  return (
    <div className="checkout-container">
      <div className="checkout">
        <div className="checkout-fecha">
          <p>Rango de fechas</p>
          <DatePicker
            selected={startDate}
            onChange={handleChange}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            excludeDates={diasOcupados}
            inline
            minDate={new Date()}
            onMonthChange={handleMonthChange}
          />
        </div>

        <div className="cant-huesp">
          <p>Cantidad de huéspedes</p>
          <input
            type="number"
            className="checkout-cant-huesp"
            min={1}
            max={cantMaxHuespedes}
            onChange={handleCantidadChange}
          />
        </div>

        <div className="checkout-botonera">
          <Boton
            texto="Confirmar alquiler"
            disabled={alquilerBloqueado}
            onClick={handleConfirmarCheckout}
          />
          <Boton
            texto="Cancelar"
            className="cancelar-checkout"
            onClick={showCheckout}
          />
        </div>
      </div>
    </div>
  );
}

export default Checkout;
