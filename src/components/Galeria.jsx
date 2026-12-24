import { useState } from "react"
import { imagen } from "../utils/inmuebles"

//* Fotos y planos en una sola tira: cada miniatura es un botón
export default function Galeria({inmueble}) {
    const [actual,setActual] = useState(0)
    const items = [
        ...(inmueble.photos||[]).map((asset,i)=>({asset,name:`Foto ${i+1}`,plano:false})),
        ...(inmueble.blueprints||[]).map((asset,i)=>({asset,name:i?`Plano ${i+1}`:"Plano",plano:true}))
    ]
    const {asset,name,plano} = items[actual]
    return (
        <div className="galeria">
            <img className={plano?"galeria_plano":""} src={imagen(asset,1400)} alt={`${name} de ${inmueble.title}`} width="1024" height="683" />
            <ul>
                {items.map((item,i) => (
                    <li key={item.name}>
                        <button type="button" aria-pressed={i===actual} onClick={()=>setActual(i)}>
                            <img src={imagen(item.asset,240)} alt="" width="120" height="80" />
                            {item.name}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
