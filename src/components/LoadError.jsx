import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

//* Aviso cuando Contentful no responde: sin esto las listas quedan vacías sin explicación
export default function LoadError() {
    const { pathname } = useLocation()
    const [failed,setFailed] = useState(false)

    useEffect(() => { setFailed(false) }, [pathname])

    useEffect(() => {
        const onError = () => setFailed(true)
        window.addEventListener("contentError", onError)
        return () => window.removeEventListener("contentError", onError)
    }, [])

    if (!failed) return null
    return (
        <div className="loadError" role="alert">
            <p>No pudimos cargar el contenido. Revisa tu conexión y vuelve a intentar.</p>
            <button type="button" onClick={() => window.location.reload()}>Reintentar</button>
        </div>
    )
}
