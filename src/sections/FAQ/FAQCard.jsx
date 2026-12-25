export default function FAQCard({item}) {
    return (
        <li>
            <details className="faqContainer">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
            </details>
        </li>
    )
}
