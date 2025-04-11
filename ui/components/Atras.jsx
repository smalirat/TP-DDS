import "./Atras.css"
import { Link } from "react-router";

function Atras({className}){
  return <Link to={"/"}><p className={`atras ${className}`}>{"\u2190 Home"}</p></Link>
}

export default Atras;