import { NavLink } from "react-router-dom"

const enlaces = [
    {to:"/inmuebles", title:"Inmuebles"},
    {to:"/sobre-nosotros", title:"Quiénes somos"},
    {to:"/blog", title:"Blog"},
    {to:"/contacto", title:"Contacto"}
]

export default function HeaderNav({open,setOpen}) {
    return (
        <nav id="navegacion" className={open?"navigation":"navigation hiddenMenu"} aria-label="Principal">
            <ul>
                {enlaces.map(({to,title}) => <li key={to}><NavLink className="navLink" to={to} onClick={() => setOpen(false)}>{title}</NavLink></li>)}
            </ul>
        </nav>
    )
}
