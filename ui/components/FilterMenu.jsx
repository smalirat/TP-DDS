import { useState, useEffect } from "react";
import {
  Label,
  CheckboxLabel,
  Text,
  RadioButton,
  RadioButtonSection,
} from "./Input";
import Boton from "./Boton";
import { Caracteristica } from "../../airbinb/models/entities/Caracteristica";
import { Moneda } from "../../airbinb/models/entities/Moneda";
import "./FilterMenu.css"

function FilterMenu({ filtros, onChangeFiltros, cerrarMenu }) {
  const [localFiltros, setLocalFiltros] = useState(filtros);

  useEffect(() => {
    setLocalFiltros(filtros);
  }, [filtros]);

  function handleChange(e) {
    const { id, value, type, checked, name } = e.target;
    console.log("FilterMenu - handleChange - Input cambiado:", {
      id,
      value,
      type,
      checked,
      name,
    });
    console.log("FilterMenu - Estado actual de filtros:", localFiltros);

    if (name === "caracteristicas") {
      let nuevasCaracteristicas = [...localFiltros.caracteristicas];
      if (checked) {
        if (!nuevasCaracteristicas.includes(value)) {
          nuevasCaracteristicas.push(value);
        }
      } else {
        nuevasCaracteristicas = nuevasCaracteristicas.filter(
          (c) => c !== value
        );
      }
      const nuevosFiltros = {
        ...localFiltros,
        caracteristicas: nuevasCaracteristicas,
      };
      console.log(
        "FilterMenu - Nuevos filtros después de cambiar características:",
        nuevosFiltros
      );
      setLocalFiltros(nuevosFiltros);
    } else {
      const nuevosFiltros = { ...localFiltros, [id]: value };
      console.log(
        "FilterMenu - Nuevos filtros después de cambiar otro campo:",
        nuevosFiltros
      );
      setLocalFiltros(nuevosFiltros);
    }
  }

  function aplicarFiltros() {
    console.log(
      "FilterMenu - aplicarFiltros - Filtros a aplicar:",
      localFiltros
    );
    onChangeFiltros(localFiltros);
    cerrarMenu();
  }

  return (
    <div className="div-filter-menu">
      <div className="div-caracteristicas">
        {[
          Caracteristica.ESTACIONAMIENTO,
          Caracteristica.AIRE_ACONDICIONADO,
          Caracteristica.WIFI,
          Caracteristica.PARRILLA,
          Caracteristica.COCINA,
          Caracteristica.CALEFACCION,
          Caracteristica.SMART_TV,
        ].map((carac) => (
          <CheckboxLabel
            key={carac}
            content={carac}
            name="caracteristicas"
            value={carac}
            checked={localFiltros.caracteristicas.includes(carac)}
            onChange={handleChange}
          />
        ))}
      </div>

      <hr />

      <div className="div-precio">
        <div className="div-precio-min-max">
          <Label content="De:" forId="precioMin"/>
          <Text
            id="precioMin"
            value={localFiltros.precioMin || ""}
            onChange={handleChange}
            className="input-precio"
            placeholder={"Precio mínimo"}
          />
          <Label content="A:" forId="precioMax"/>
          <Text
            id="precioMax"
            value={localFiltros.precioMax || ""}
            onChange={handleChange}
            className="input-precio"
            placeholder={"Precio máximo"}
          />
        </div>
        <RadioButtonSection className="monedas">
          <legend>Moneda</legend>
          {[Moneda.PESO_ARG, Moneda.DOLAR_USA, Moneda.REALES].map((moneda) => (
            <RadioButton
              key={moneda}
              content={moneda}
              group="moneda"
              checked={localFiltros.moneda === moneda}
              onChange={() => setLocalFiltros((prev) => ({ ...prev, moneda }))}
            />
          ))}
        </RadioButtonSection>
      </div>

      <hr />

      <div className="div-max-huespedes">
        <Label content="Max. huéspedes" forId="cantHuespedes" />
        <Text
          id="cantHuespedes"
          value={localFiltros.cantHuespedes || ""}
          onChange={handleChange}
        />
      </div>

      <hr />

      <Boton
        className="boton-aplicar-filtro"
        texto="Aplicar filtros"
        onClick={aplicarFiltros}
      />
    </div>
  );
}

export default FilterMenu;
