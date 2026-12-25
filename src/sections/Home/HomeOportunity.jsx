import { Link } from "react-router-dom"

import Datos from "../../components/Datos"
import Plano from "../../components/Plano"
import { formatAddress } from "../../utils/textFunctions"
import { datosInmueble, formatNumber } from "../../utils/inmuebles"

const EN_PORTADA = ["Valor del token","Rentabilidad con alquiler","Superficie","Habitaciones"]

export default function HomeOportunity({inmueble}) {
    return (
        <section className="portada ancho">
            <div className="portada_texto">
                <h1>Invierte en un piso de Sevilla desde 100 euros</h1>
                <p>Metro Futuro divide cada inmueble en tokens. Con uno solo ya te corresponde una parte del alquiler de cada mes y de la ganancia cuando se vende.</p>
                <div className="acciones">
                    <Link className="boton" to={inmueble ? `/inmuebles/${inmueble.url}` : "/inmuebles"}>Ver el inmueble</Link>
                    <a className="enlace" href="#pasos">Cómo invertir</a>
                </div>
            </div>

            <article className="fichaPlano">
                <div className="fichaPlano_dibujo">
                    <Plano token />
                    <p className="fichaPlano_token">Un token, a escala{inmueble && `: el piso se divide en ${formatNumber(inmueble.tokensQuantity)}`}</p>
                </div>
                <div className="fichaPlano_datos">
                    {inmueble && <>
                        <h2>{inmueble.title}</h2>
                        <p>{formatAddress(inmueble)}</p>
                        <Datos items={datosInmueble(inmueble).filter(({label})=>EN_PORTADA.includes(label))} />
                    </>}
                </div>
            </article>
        </section>
    )
}
