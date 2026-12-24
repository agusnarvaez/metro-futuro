//* ###### VISTA DE HOME ####
import { useEffect } from "react"

import HomeAbout from "../sections/Home/HomeAbout"
import HomeInvestmentSteps from "../sections/Home/HomeInvSteps"
import HomeOportunity from "../sections/Home/HomeOportunity"
import HomeBenefits from "../sections/Home/HomeBenefits"
import HomePartners from "../sections/Home/HomePartners"
import HomeFaq from "../sections/Home/HomeFaq"
import HomePress from "../sections/Home/HomePress"
import HelmetData from "../components/HelmetData"
import { getFullList } from "../client/client"
import { ordenados } from "../utils/inmuebles"

export default function Home({metaData,list,setList,investments,setInvestments}) {

    useEffect(()=>{
        getFullList(list,setList,investments,setInvestments)
    },[list,setList,investments,setInvestments])

    const inmueble = ordenados(investments)[0]?.fields

    return (
        <main className="homePage">
            <HelmetData metaData={metaData} />
            <HomeOportunity inmueble={inmueble} />
            <HomeAbout inmueble={inmueble} />
            <HomeInvestmentSteps/>
            <HomeBenefits/>
            <HomePress />
            <HomePartners/>
            <HomeFaq/>
        </main>
    )
}
