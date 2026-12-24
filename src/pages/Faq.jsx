import HomeFaq from "../sections/Home/HomeFaq"
import HelmetData from "../components/HelmetData"

export default function Faq({metaData}) {
    return (
        <main>
            <HelmetData metaData={metaData} />
            <HomeFaq titulo="h1" />
        </main>
    )
}
