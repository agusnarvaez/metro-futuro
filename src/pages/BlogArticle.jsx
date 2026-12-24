import { useEffect, useState } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

import HelmetData from "../components/HelmetData"
import { handleListItems } from "../utils/listFunctions"
import { imagen } from "../utils/inmuebles"
import { RICHTEXT_OPTIONS, formatDate } from "../utils/textFunctions"

export default function BlogArticle({list,setList,metaData,articles,setArticles}) {
	const { id } = useParams()
	const navigate = useNavigate()
	const [item,setItem] = useState()
	const [newMetaData,setNewMetaData] = useState(metaData)

	useEffect(() => {
		handleListItems(list,setList,articles,setArticles,id,item,setItem,newMetaData,setNewMetaData,navigate)
	}, [list,setList,id,item,newMetaData,articles,setArticles,navigate])

	const {width,height} = item?.cover.fields.file.details.image ?? {}

	return (
		<main className="ancho">
			<HelmetData metaData={newMetaData} />
			{!item ? <p className="loading">Cargando...</p> :
			<article className="articulo">
				<h1>{item.title}</h1>
				<p className="articulo_datos">{[].concat(item.author).join(", ")}, <time dateTime={item.published.slice(0,10)}>{formatDate(item.published)}</time>. Lectura de {item.lectureTime} minutos</p>
				<img className="articulo_tapa" src={imagen(item.cover,1400)} alt="" width={width} height={height} />
				<div className="texto">{documentToReactComponents(item.content,RICHTEXT_OPTIONS)}</div>
				<Link className="enlace" to="/blog">Más artículos</Link>
			</article>}
		</main>
	)
}
