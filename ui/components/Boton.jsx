import "./Boton.css"
import { useState } from "react"

function Boton({texto, disabled=false, className, onClick}){
  return <button className={className + " boton"} onClick={onClick} disabled={disabled}>{texto}</button>
}

export function ToggleButton({texto, disabled=false, className, onClick}) {
  const [toggle, setToggle] = useState(false)
  
  function handleToggleClick(onClick){
    toggle ? setToggle(false) : setToggle(true)
    onClick()
  }

  return (
    <Boton className={`${className} toggle-${toggle}`} texto={texto} disabled={disabled} onClick={e => handleToggleClick(onClick)} />
  )
}

export default Boton