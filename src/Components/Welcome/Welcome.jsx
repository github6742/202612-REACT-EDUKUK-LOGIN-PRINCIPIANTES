import Boton from "../Boton/Boton"
import "./Welcome.css"
import { useLocation } from "react-router-dom";

const Welcome = () => {
    const location = useLocation();
    const {correo} = location.state || {};
  return (
    <section className="welcome">
        <nav>
            <h3>Bienvenido {correo}</h3>
            <Boton/>
        </nav>
        <div className="container">
        </div>
    </section>
  )
}

export default Welcome