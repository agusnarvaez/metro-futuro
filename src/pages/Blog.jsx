import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import HelmetData from "../components/HelmetData"
import { getFullList } from "../client/client"
import { imagen } from "../utils/inmuebles"
import { formatDate } from "../utils/textFunctions"

export default function Blog({metaData,list,setList,articles,setArticles}) {

	useEffect(()=>{
		getFullList(list,setList,articles,setArticles)
	},[list,setList,articles,setArticles])

	const [visibles,setVisibles] = useState(12)
	const recientes = [...articles].sort((a,b)=>b.fields.published.localeCompare(a.fields.published))

	return (
		<main className="ancho">
			<HelmetData metaData={metaData} />
			<h1>Blog</h1>
			<div className="articulos">
				{recientes.slice(0,visibles).map(({sys,fields:{title,description,url,cover,published}}) => (
					<article key={sys.id}>
						<img src={imagen(cover,640)} alt="" width="640" height="400" loading="lazy" />
						<time dateTime={published.slice(0,10)}>{formatDate(published)}</time>
						<h2><Link to={`/blog/${encodeURIComponent(url)}`}>{title}</Link></h2>
						<p>{description}</p>
					</article>
				))}
			</div>
			{visibles < recientes.length && <button type="button" className="enlace" onClick={()=>setVisibles(visibles+12)}>Ver más artículos</button>}
		</main>
	)
}
