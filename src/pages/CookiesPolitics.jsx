import { Link } from "react-router-dom"
import HelmetData from "../components/HelmetData"

export default function CookiesPolitics({metaData}) {
    return (
        <main className="ancho texto">
            <HelmetData metaData={metaData} />
            <h1>Política de cookies</h1>
            <p>Este sitio de demostración no guarda cookies propias ni mide visitas.</p>
            <p>El mapa de la ficha de cada inmueble lo carga Google Maps, que puede guardar las suyas. Puedes borrarlas o bloquearlas desde la configuración de tu navegador.</p>
            <p>Los datos que escribas en el <Link to="/contacto">formulario de contacto</Link> no se envían ni se guardan.</p>
        </main>
    )
}
