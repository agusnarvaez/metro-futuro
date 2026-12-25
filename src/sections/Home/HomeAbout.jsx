import { Link } from 'react-router-dom'
import { imagen } from '../../utils/inmuebles'

export default function HomeAbout({inmueble}) {
    return (
        <section className="porMetro ancho">
            <figure>
                {inmueble && <img src={imagen(inmueble.photos[0],1200)} alt={`Salón y cocina de ${inmueble.title}`} width="1024" height="683" loading="lazy" />}
            </figure>
            <div>
                <h2>Inversiones por m²</h2>
                <p>Somos una startup global que da acceso a una cartera diversificada de activos financieros digitales en el mercado inmobiliario de Europa.</p>
                <p>Cada persona adapta la estrategia a lo que necesita: entra desde 100 euros y recibe dividendos mensuales.</p>
                <Link className="enlace" to="/sobre-nosotros">Quiénes somos</Link>
            </div>
        </section>
    )
}
