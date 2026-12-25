//* Plano de Sevilla MF1 (Blanca Paloma 2), calcado del plano que está en Contentful.
//* Un token es 1/1221 del piso: a la escala del dibujo, un cuadrado de 14 x 14.
//* ponytail: hay un solo inmueble con plano; si se suman otros, el dibujo pasa a ser un dato de cada uno
export default function Plano({className="",token=false}) {
    return (
        <svg className={`plano ${className}`} viewBox="-2 -2 556 563" role="img" aria-label="Plano del piso Sevilla MF1: cuatro habitaciones, un baño, salón con cocina y balcón">
            <path className="plano_muros" fillRule="evenodd" d="M0 0H217V82H262V75H275V64H400V85H552V501H0Z M14 10V298H206V281H385V211H246V203H280V91H191V67H201V10Z M290 79V204H385V79Z M392 99V280H537V99Z M14 305V486H206V305Z M214 290V486H329V290Z M337 290V486H537V290Z"/>
            <g className="plano_muebles">
                <path d="M1 501V559H226V501"/>
                <path d="M112 21h34v71h-34zM96 27h8v23h-8zM96 57h8v23h-8zM157 27h8v23h-8zM157 57h8v23h-8zM104 27h8M104 50h8M104 57h8M104 80h8M146 27h11M146 50h11M146 57h11M146 80h11"/>
                <path d="M26 181l41-2v106l-41-3zM41 181v101M14 160h12v138M14 70h28v90h-28M42 114h16v44h-16"/>
                <path d="M191 125h52v43h-107v50h110v-50M243 133h37M243 168h37M158 171h51v27h-51zM183 171v27M136 198h110M173 218v18h22v-18M225 218v18h21v-18"/>
                <path d="M290 134h28a17 17 0 0 0 17-17V79M290 154h29v50M357 79v11h24V79M368 90a11 15 0 1 0 .1 0"/>
                <path d="M392 128h50V99M473 99v118h62M473 134h62M484 101h40v26h-40zM400 143l14-14 21 7-14 22zM445 280v-34h92"/>
                <path d="M14 340h127v-35M14 371h97v97H14M52 371v97M17 376h23v41H17zM17 419h23v43H17zM206 402h-29v74h29M148 425l12-17 17 7v18l-9 11z"/>
                <path d="M214 325h60v-35M268 486V374h61M268 447h61M278 457h40v26h-40zM214 457h49v29M222 446l15-19 20 11-8 19h-12z"/>
                <path d="M397 290v35h140M537 359h-97v97h97M498 359v97M508 363h26v43h-26zM508 409h26v42h-26zM337 412h29v74M367 463l9-18 20 15-10 20z"/>
            </g>
            <g className="plano_puertas">
                <path d="M14 18l30 29M392 275h41a41 41 0 0 0-41-41M381 204v-41a43 41 0 0 0-43 41M326 290v41a43 41 0 0 1-43-41M345 290v41a41 41 0 0 0 41-41M199 305l-29 29"/>
            </g>
            {token && <rect className="plano_token" x="92" y="226" width="14" height="14"/>}
        </svg>
    )
}
