import { useState } from "react";
import "./Calendario.css";

export function Calendario({ onReservar }) {
    const [fechaEntrada, setFechaEntrada] = useState("");
    const [fechaSalida, setFechaSalida] = useState("");

    const handleReservar = () => {
        if (fechaEntrada && fechaSalida) {
            onReservar({ fechaEntrada, fechaSalida });
        } else {
            alert("Por favor seleccione ambas fechas");
        }
    };

    return (
        <div className="calendario-container">
            <div className="calendario-inputs">
                <div className="calendario-input-group">
                    <label htmlFor="fechaEntrada">Fecha de entrada</label>
                    <input
                        type="date"
                        id="fechaEntrada"
                        value={fechaEntrada}
                        onChange={(e) => setFechaEntrada(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                    />
                </div>
                <div className="calendario-input-group">
                    <label htmlFor="fechaSalida">Fecha de salida</label>
                    <input
                        type="date"
                        id="fechaSalida"
                        value={fechaSalida}
                        onChange={(e) => setFechaSalida(e.target.value)}
                        min={fechaEntrada || new Date().toISOString().split("T")[0]}
                    />
                </div>
            </div>
            <button className="calendario-boton-reservar" onClick={handleReservar}>
                Reservar
            </button>
        </div>
    );
}