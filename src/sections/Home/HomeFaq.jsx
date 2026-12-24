import PrincipalFAQ from "../FAQ/PrincipalFAQ"
import HiddenFAQ from "../FAQ/HiddenFAQ"

//* En /ayuda es el título de la página; en la portada, el de una sección
export default function HomeFaq({titulo:Titulo="h2"}) {
    return (
        <section className="preguntas ancho">
            <Titulo>Preguntas frecuentes</Titulo>
            <div>
                <PrincipalFAQ/>
                <HiddenFAQ/>
            </div>
        </section>
    )
}
