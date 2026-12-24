import pasos from "../../data/homePasos"

export default function HomeInvestmentSteps() {
    return (
        <section className="pasos" id="pasos">
            <div className="ancho">
                <h2>Cómo invertir</h2>
                <ol>
                    {pasos.map(({title,text}) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
                </ol>
            </div>
        </section>
    )
}
