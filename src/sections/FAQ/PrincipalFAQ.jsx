import FAQCard from "./FAQCard"
import completeFaqList from "../../data/faqList"

export default function PrincipalFAQ() {
    return (
        <ul className="faqList" id="principalFaqs">
            {completeFaqList.principal.map((item) => <FAQCard item={item} key={item.id}/>)}
        </ul>
    )
}
