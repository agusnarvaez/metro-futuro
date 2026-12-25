export default function PartnerCard({partner:{link,img,name}}) {
    const logo = <img alt={name} src={img} loading="lazy" />
    return <li>{link ? <a target="_blank" href={link} rel="noopener noreferrer">{logo}</a> : logo}</li>
}
