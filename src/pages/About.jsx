import { Link } from "react-router-dom"

import Plano from "../components/Plano"
import HelmetData from "../components/HelmetData"
import sala from "../assets/img/aboutLiving.jpg"

const servicios = ["Analizamos y estructuramos el negocio inmobiliario","Aplicamos la tecnología en el activo","Realizamos la estrategia de marketing","Lo comercializamos para obtener su plusvalía"]

const foco = [
    {title:"Misión", text:"Dar acceso a cualquier persona del mundo a que pueda ser parte del negocio del Real Estate en Europa."},
    {title:"Visión", text:"Globalizar la industria de bienes raíces a través de la educación, la tecnología y la capitalización de las inversiones de nuestra comunidad."},
    {title:"Valores", text:"El conocimiento, la transparencia y la inclusión, para un trabajo en equipo por el bien común."}
]

export default function About({metaData}) {
    return (
        <main className="nosotros">
            <HelmetData metaData={metaData} />

            <section className="ancho nosotros_inicio">
                <h1>Una empresa global de inmuebles tokenizados</h1>
                <p>Metro Futuro busca la mejor oportunidad en los mercados europeos y se ocupa del inmueble hasta que se vende.</p>
            </section>

            <section className="ancho nosotros_servicios">
                <img src={sala} alt="" loading="lazy" />
                <div>
                    <h2>De la compra a la venta</h2>
                    <ol>{servicios.map(servicio => <li key={servicio}>{servicio}</li>)}</ol>
                </div>
            </section>

            <section className="ancho nosotros_foco">
                <h2>Nuestro foco</h2>
                <dl>{foco.map(({title,text}) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
            </section>

            <section className="franja">
                <Plano />
                <div className="ancho">
                    <h2>Todos podemos participar de la compra y operación de un inmueble en Europa</h2>
                    <Link className="boton boton--claro" to="/inmuebles">Ver inmuebles</Link>
                </div>
            </section>

            <section className="ancho nosotros_valor">
                <h2>Más acceso a la industria inmobiliaria</h2>
                <div>
                    <p>Un inmueble cubre una necesidad primaria de cualquier persona y es, además, una inversión productiva.</p>
                    <p>Usamos tecnología blockchain para registrar los tokens inmobiliarios con smart contracts (contratos inteligentes). Así generamos pequeñas participaciones del inmueble, lo que llamamos el fraccionamiento por m²: cualquier persona puede comprar un token, que es la representación digital del negocio asociado al inmueble.</p>
                    <p>Desde nuestra plataforma, con tu billetera digital, puedes manejar tus inversiones, vender o comprar los tokens y recibir los dividendos cada mes.</p>
                </div>
            </section>
        </main>
    )
}
