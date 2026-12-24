import { Link } from "react-router-dom"
import bappsLogo from "../../assets/img/logos/logoBappsFooter.png"

const paginas = [
    {to:"/inmuebles", title:"Inmuebles"},
    {to:"/sobre-nosotros", title:"Quiénes somos"},
    {to:"/ayuda", title:"Preguntas frecuentes"},
    {to:"/blog", title:"Blog"}
]

const redes = [
    {name:"Instagram", href:"https://www.instagram.com/metrofuturo/"},
    {name:"LinkedIn", href:"https://www.linkedin.com/company/metro-futuro/posts/?feedView=all"},
    {name:"X", href:"https://x.com/Metrofuturo"},
    {name:"YouTube", href:"https://www.youtube.com/channel/UCmiKhrSZxmtVFlz7wt1dcKw"},
    {name:"TikTok", href:"https://www.tiktok.com/@metrofuturo"},
    {name:"Telegram", href:"https://t.me/metrofuturodefi"}
]

export default function Footer() {
    return (
        <footer className="pie">
            <div className="ancho pie_columnas">
                <section>
                    <h2>Metro Futuro</h2>
                    <ul>{paginas.map(({to,title}) => <li key={to}><Link to={to}>{title}</Link></li>)}</ul>
                </section>
                <section>
                    <h2>Redes</h2>
                    <ul className="pie_redes">{redes.map(({name,href}) => <li key={name}><a href={href} target="_blank" rel="noreferrer">{name}</a></li>)}</ul>
                </section>
                <section>
                    <h2>Oficinas</h2>
                    <address>Metro Futuro DeFi SL (B72928500)<br/>Calle Augusto Plasencia 1, Sevilla, España</address>
                    <address>Metro Futuro SRL (30718689410)<br/>Tucumán 1, piso 4, CABA, Argentina</address>
                </section>
                {/* Sin enlaces: es una demo, los mensajes le llegarían a la empresa real */}
                <section>
                    <h2>Contacto</h2>
                    <p>+54 11 6492-5109<br/>info@metro-futuro.com</p>
                </section>
            </div>
            <div className="ancho pie_final">
                <img src={bappsLogo} alt="Diseñado por bapps" loading="lazy" />
                <p>Sitio de demostración: no registra usuarios ni recibe inversiones.</p>
                <ul>
                    <li><Link to="/politica-de-cookies">Cookies</Link></li>
                    <li><Link to="/terminos-y-condiciones">Términos y condiciones</Link></li>
                </ul>
            </div>
        </footer>
    )
}
