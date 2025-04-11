import { useState } from "react";
import FilterMenu from "./FilterMenu";
import Boton from "./Boton";
import "./Filter.css"

export function Filter({ filtros, onChangeFiltros, className }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <div className={className} style={{ position: "relative" }}>
      <Boton onClick={toggleMenu} texto="Filtros" className={menuOpen ? "menu-open" : ""}/>

      {menuOpen && (
        <FilterMenu
          filtros={filtros}
          onChangeFiltros={onChangeFiltros}
          cerrarMenu={() => setMenuOpen(false)}
        />
      )}
    </div>
  );
}