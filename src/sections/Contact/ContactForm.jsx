import { useState } from "react"

const fields = [
    {name:"from_name", type:"text", label:"Nombre", autoComplete:"name"},
    {name:"from_email", type:"email", label:"Email", autoComplete:"email"},
    {name:"phone", type:"tel", label:"Teléfono", autoComplete:"tel"},
    {name:"subject", type:"text", label:"Asunto"}
]

export default function ContactForm() {

    const [sent,setSent] = useState(false)

    //* La validación es la del navegador: marca el campo, explica el error y lleva el foco
    //* ponytail: sitio demo de portfolio, el formulario no envía datos
    const handleSubmit = (e) => {
        e.preventDefault()
        e.target.reset()
        setSent(true)
    }

    return (
        <form className="formulario" onSubmit={handleSubmit} onChange={() => setSent(false)}>
            {fields.map(({label,...field}) => (
                <label key={field.name}>{label}<input {...field} required /></label>
            ))}
            <label className="formulario_mensaje">Mensaje<textarea name="message" rows="5" required /></label>
            <button className="boton" type="submit">Enviar</button>
            <p role="status">{sent && "Sitio de demostración: el formulario no envía datos."}</p>
        </form>
    )
}
