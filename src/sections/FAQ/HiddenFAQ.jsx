import { useState } from "react"

import FAQCard from "./FAQCard"
import completeFaqList from "../../data/faqList"

export default function HiddenFAQ() {

    const [expanded,setExpanded]= useState(false)

    return (
        <>
            {expanded && (
                <ul className="faqList">
                    {completeFaqList.hidden.map((item) => <FAQCard item={item} key={item.id}/>)}
                </ul>
            )}
            <button type="button" className="enlace" id="faqLink" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                {expanded ? "Ver menos preguntas" : "Ver más preguntas"}
            </button>
        </>
    )
}
