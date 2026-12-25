import { useEffect } from "react"
import { Link } from "react-router-dom"

import Datos from "../components/Datos"
import HelmetData from "../components/HelmetData"
import { getFullList } from "../client/client"
import { datosInmueble, imagen, ordenados } from "../utils/inmuebles"
import { formatAddress } from "../utils/textFunctions"

export default function Investments({list,setList,investments,setInvestments,metaData}) {

    useEffect(()=>{
        getFullList(list,setList,investments,setInvestments)
    },[list,setList,investments,setInvestments])

    return (
        <main className="ancho">
            <HelmetData metaData={metaData} />
            <h1>Inmuebles tokenizados</h1>
            <div className="inmuebles">
                {ordenados(investments).map(({sys,fields:inmueble}) => (
                    <article className={inmueble.available?"inmueble":"inmueble inmueble--proximo"} key={sys.id}>
                        <img src={imagen(inmueble.photos[0],1200)} alt="" width="1024" height="683" />
                        <div>
                            <p className="estado">{inmueble.available?"Vigente":"Próximamente"}</p>
                            <h2>{inmueble.available ? <Link to={`/inmuebles/${inmueble.url}`}>{inmueble.title}</Link> : inmueble.title}</h2>
                            <p>{formatAddress(inmueble)}</p>
                            <Datos items={datosInmueble(inmueble)} />
                            {inmueble.available && <span className="boton" aria-hidden="true">Ver el inmueble</span>}
                        </div>
                    </article>
                ))}
            </div>
        </main>
    )
}
