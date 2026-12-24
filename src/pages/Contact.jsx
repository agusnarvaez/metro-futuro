import HelmetData from "../components/HelmetData"
import ContactForm from "../sections/Contact/ContactForm"

export default function Contact({metaData}) {
    return (
        <main className="ancho contacto">
            <HelmetData metaData={metaData} />
            <div>
                <h1>Contacto</h1>
                <p>Cuéntanos qué inmueble te interesa o qué duda tienes.</p>
            </div>
            <ContactForm />
        </main>
    )
}
