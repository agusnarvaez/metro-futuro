// Logos Partners
import metroXLogo from "../../assets/img/logos/metroXLogo.png"
import stayRealTVLogo from "../../assets/img/logos/stayRealTVLogo.png"
import polygonLogo from "../../assets/img/logos/polygonLogo.png"
import beccarLogo from "../../assets/img/logos/beccarVarelaLogo.png"
import cafLogo from "../../assets/img/logos/cafLogo.png"
import cdsLogo from "../../assets/img/logos/cdsLogo.png"
import cicloLogo from "../../assets/img/logos/cicloLogo.png"
import jjgroupLogo from "../../assets/img/logos/j&jgroupLogo.png"

// Componentes
import PartnerCard from './PartnerCard'

export default function HomePartners() {
    const partnersList = [
        {
            img: metroXLogo,
            name: "MetroX"
        },
        {
            img: stayRealTVLogo,
            name: "StayReal TV"
        },
        {
            link:"https://polygon.technology/",
            img: polygonLogo,
            name: "Polygon"
        },
        {
            link: "https://www.beccarvarela.com/",
            img: beccarLogo,
            name: "Beccar Varela"
        },
        {
            link: "https://camarafintech.org/",
            img: cafLogo,
            name: "Cámara Argentina Fintech"
        },
        {
            link: "https://www.cdsyasociados.com.ar/index.htm",
            img: cdsLogo,
            name: "CDS y Asociados"
        },
        {
            link: "https://cicloglobalre.com/",
            img: cicloLogo,
            name: "Ciclo Global RE"
        },
        {
            link: "https://jjgroup.com.ar/",
            img: jjgroupLogo,
            name: "J&J Group"
        }
    ]
    return (
        <section className="logos ancho">
            <h2>Partners</h2>
            <ul>
                {partnersList.map((partner) => <PartnerCard partner={partner} key={partner.name}/>)}
            </ul>
        </section>
    )
}
