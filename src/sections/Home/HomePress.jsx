// Logos Partners
import ambitoLogo from "../../assets/img/logos/ambitoLogo.png"
import economistaLogo from "../../assets/img/logos/economistaLogo.jpg"
import realEstateLogo from "../../assets/img/logos/realEstateLogo.png"
import infobaeLogo from "../../assets/img/logos/infobaeLogo.png"
import laNacionLogo from "../../assets/img/logos/laNacionLogo.png"
import neuraLogo from "../../assets/img/logos/neuraLogo.png"
import forbesLogo from '../../assets/img/logos/forbes-logo.svg'
// Componentes
import PartnerCard from './PartnerCard'

export default function HomePress() {
    const partnersList = [
        {
            link: "https://www.ambito.com/economia/boom-hidrocarburos-desarrollaran-una-nueva-ciudad-el-corazon-vaca-muerta-n5818232?utm_campaign=newsletter_10_-_11dic&utm_medium=email&utm_source=RD+Station",
            img: ambitoLogo,
            name: "Ámbito"
        },
        {
            link: "https://x.com/ElEconomista_/status/1734975086921122069",
            img: economistaLogo,
            name: "El Economista"
        },
        {
            link:"https://www.youtube.com/watch?v=a4ovUlWAT1c&list=PLYNs9h3-e4UPCZebn3P8c2Al9GSRjfOjj",
            img: realEstateLogo,
            name: "Real Estate, en YouTube"
        },
        {
            link: "https://www.infobae.com/economia/2022/10/17/tokenizar-casas-y-departamentos-en-que-consiste-la-nueva-tendencia-cripto-y-como-invertir-desde-usd-100/",
            img: infobaeLogo,
            name: "Infobae"
        },
        {
            link: "https://www.lanacion.com.ar/propiedades/tokens-inmobiliarios-quien-es-el-joven-que-esta-digitalizando-el-mercado-de-propiedades-local-nid04082021/",
            img: laNacionLogo,
            name: "La Nación"
        },
        {
            link: "https://www.youtube.com/watch?v=4ilGDg0r3aI",
            img: neuraLogo,
            name: "Neura, en YouTube"
        },
        {
            link: 'https://www.forbesargentina.com/negocios/como-estrategia-comercial-startups-argentinas-quieren-conquistar-estados-unidos-n57983',
            img: forbesLogo,
            name: "Forbes Argentina"
        }
    ]
    return (
        <section className="logos ancho">
            <h2>En los medios</h2>
            <ul>
                {partnersList.map((partner) => <PartnerCard partner={partner} key={partner.name}/>)}
            </ul>
        </section>
    )
}
