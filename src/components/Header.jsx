import { useEffect, useRef, useState } from "react"

//* COMPONENTS
import HeaderNav from "./Header/HeaderNav"
import HeaderIcons from "./Header/HeaderIcons"

export default function Header() {

    const [open, setOpen] = useState(false)
    const toggleRef = useRef(null)

    //* Escape cierra el menú y devuelve el foco al botón que lo abrió
    useEffect(() => {
        if (!open) return
        const onKeyDown = (e) => {
            if (e.key !== "Escape") return
            setOpen(false)
            toggleRef.current?.focus()
        }
        document.addEventListener("keydown", onKeyDown)
        return () => document.removeEventListener("keydown", onKeyDown)
    }, [open])

    return (
        <header className="header">

            <HeaderIcons open={open} setOpen={setOpen} toggleRef={toggleRef} />

            <HeaderNav open={open} setOpen={setOpen} />

        </header >
    )
}
