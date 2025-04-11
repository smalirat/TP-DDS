import { useState } from "react"
import Boton from "./Boton"
import "./Carrousel.css"

export function Carrousel({fotos, className}){
  const [fotoActual, setFotoActual] = useState(0)

  function fotoSiguiente(e){
    e.stopPropagation()
    e.preventDefault()
    if(fotoActual == fotos.length - 1){
      setFotoActual(0)
    } else {
      setFotoActual(fotoActual+1)
    }
  }

  function fotoAnterior(e){
    e.stopPropagation()
    e.preventDefault()
    if(fotoActual == 0){
      setFotoActual(fotos.length - 1)
    } else {
      setFotoActual(fotoActual - 1)
    }
  }

  return(
    <div className={"carrousel-div " + className}>
      {fotos.length == 1 ?  null :
        <div className="carrousel-botonera">
          <Boton className="boton-carrousel" texto={"\u2190"} onClick={e => fotoAnterior(e)} disabled={fotos.length == 1}/>
          <Boton className="boton-carrousel" texto={"\u2192"} onClick={e => fotoSiguiente(e)} disabled={fotos.length ==1}/>
        </div>
      }
      <img src={fotos[fotoActual]} className="carrousel-img"/>
    </div>
  )
}