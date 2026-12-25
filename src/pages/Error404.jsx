import { Link } from "react-router-dom"
import HelmetData from "../components/HelmetData"

export default function Error404({metaData}) {
    return (
        <main className="ancho aviso">
            <HelmetData metaData={metaData} />
            <h1>Esta página no existe</h1>
            <p>El enlace puede estar mal escrito o la página ya no está publicada.</p>
            <div className="acciones">
                <Link className="boton" to="/">Volver al inicio</Link>
                <Link className="enlace" to="/inmuebles">Ver inmuebles</Link>
            </div>
        </main>
    )
}
