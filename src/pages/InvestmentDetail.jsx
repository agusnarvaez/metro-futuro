import { useState, useEffect } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

import Datos from "../components/Datos"
import Galeria from "../components/Galeria"
import HelmetData from "../components/HelmetData"
import Map from "../components/GoogleMapReact"
import { datosInmueble } from "../utils/inmuebles"
import { RICHTEXT_OPTIONS, formatAddress } from "../utils/textFunctions"
import { itemHasEntries, handleListItems } from "../utils/listFunctions"

export default function InvestmentDetail({list,setList,metaData,investments,setInvestments}) {
    const investmentId = useParams().id
    const navigate = useNavigate()

    const [inmueble,setInmueble] = useState({})
    const [newMetaData,setNewMetaData] = useState(metaData)

    useEffect(() => {
        handleListItems(list,setList,investments,setInvestments,investmentId,inmueble,setInmueble,newMetaData,setNewMetaData,navigate)
    }, [list,setList,investmentId,inmueble,investments,setInvestments,newMetaData,navigate])

    if (!itemHasEntries(inmueble)) return (
        <main className="ancho"><HelmetData metaData={newMetaData}/><p className="loading">Cargando...</p></main>
    )

    const [destacado,...datos] = datosInmueble(inmueble)

    return (
        <main className="ancho">
            <HelmetData metaData={newMetaData}/>

            <div className="fichaInmueble">
                <header>
                    <h1>{inmueble.title}</h1>
                    <p>{formatAddress(inmueble)}</p>
                </header>

                <Galeria inmueble={inmueble} />

                <aside className="hoja">
                    <p className="hoja_destacado">{destacado.label} <strong>{destacado.value}</strong></p>
                    <Datos items={datos} />
                    <Link className="boton" to="/contacto">Quiero invertir</Link>
                    {inmueble.brochure && <a className="enlace" href={inmueble.brochure.fields.file.url} target="_blank" rel="noreferrer">Descargar brochure (PDF)</a>}
                </aside>

                <section className="texto">
                    <h2>El inmueble</h2>
                    {documentToReactComponents(inmueble.description,RICHTEXT_OPTIONS)}
                </section>
            </div>

            {/* Fuera de la grilla: adentro, la tarjeta fija (.hoja) bajaría hasta quedar tapada por el mapa. */}
            <section className="mapa" aria-label="Ubicación">
                <Map coordinates={inmueble.mapCoordinates}/>
            </section>
        </main>
    )
}
