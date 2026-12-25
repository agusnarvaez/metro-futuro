export default function Datos({items,className=""}) {
    return (
        <dl className={`datos ${className}`}>
            {items.map(({label,value}) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
        </dl>
    )
}
