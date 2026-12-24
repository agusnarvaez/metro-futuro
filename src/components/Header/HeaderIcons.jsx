//* Logo de Metro Futuro
import metroFuturoLogo from "../../assets/img/logos/metroFuturoLogo.svg"

//* Ícono de menú
import burgerMenuIcon from "../../assets/img/icons/burgerMenuIcon.svg"
import burgerMenuCrossIcon from "../../assets/img/icons/BurgerMenuCrossIcon.svg"

import { Link } from 'react-router-dom'

export default function HeaderIcons({open,setOpen,toggleRef}) {
    return (
        <div className="headerIcons">
            <Link to="/" onClick={() => setOpen(false)}>
                <img src={metroFuturoLogo} alt="Metro Futuro, inicio" className="metroFuturoLogo" />
            </Link>

            <button
                ref={toggleRef}
                type="button"
                className="burgerMenuButton"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls="navegacion"
                onClick={() => setOpen(!open)}
            >
                <img src={open ? burgerMenuCrossIcon : burgerMenuIcon} alt="" />
            </button>
        </div>
    )
}
