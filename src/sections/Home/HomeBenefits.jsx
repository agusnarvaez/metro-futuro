//* Sin "liquidez inmediata", "rentabilidad superior al 10%" ni "reguladas por la CNMV": son promesas
//* financieras de la empresa real, que este sitio de demostración no puede sostener
const beneficios = [
    {title:"Ingresos cada mes", text:"La parte del alquiler que corresponde a tus tokens."},
    {title:"Ganancia por la venta", text:"Cuando el inmueble se vende, se reparte la diferencia."},
    {title:"Gestión integral", text:"Metro Futuro se ocupa de todo, desde la compra hasta la venta."},
    {title:"Desde cualquier lugar", text:"El proceso es digital, de la firma al cobro."}
]

export default function HomeBenefits() {
    return (
        <section className="beneficios ancho">
            <h2>Qué recibe quien invierte</h2>
            <ul>
                {beneficios.map(({title,text}) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
        </section>
    )
}
