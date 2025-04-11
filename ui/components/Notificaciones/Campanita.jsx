import { useState } from "react"
import "./Campanita.css"
import MenuNotificaciones from "./MenuNotificaciones"

function Campanita({className,style}){

  const [abrirMenuNotificaciones, setAbrirMenuNotificaciones] = useState(false)

  function toggleNotificaciones(){
    setAbrirMenuNotificaciones(!abrirMenuNotificaciones)
  }

  return (
    <>
      <div className={`campanita-container campanita-active-${abrirMenuNotificaciones} ${className}`} onClick={toggleNotificaciones} style={style}>
        <svg className="campanita" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V2.5h-3v2.18C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
      </div>

      {abrirMenuNotificaciones ? <MenuNotificaciones/> : null}
    </>
  )
}

export default Campanita