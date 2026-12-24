const NUMERO = new Intl.NumberFormat("es-ES",{maximumFractionDigits:2,useGrouping:"always"})

const formatNumber = (n) => NUMERO.format(n)

//* Los datos de la ficha, en el orden en que se leen. Los inmuebles sin publicar traen ceros: se omiten
const datosInmueble = (inmueble) => [
    {label:"Valor del token", value:inmueble.tokenValue, unit:" €"},
    {label:"Tokens emitidos", value:inmueble.tokensQuantity, unit:""},
    {label:"Rentabilidad con alquiler", value:inmueble.rentProfit, unit:" %"},
    {label:"Rentabilidad con venta", value:inmueble.saleProfit, unit:" %"},
    {label:"Superficie", value:inmueble.area, unit:" m²"},
    {label:"Habitaciones", value:inmueble.rooms, unit:""},
    {label:"Baños", value:inmueble.bathrooms, unit:""}
].filter(({value})=>value).map(({label,value,unit})=>({label,value:formatNumber(value)+unit}))

//* Contentful achica y convierte la imagen si se lo pide en la url
const imagen = (asset,ancho) => `${asset.fields.file.url}?w=${ancho}&fm=webp&q=75`

//* El inmueble abierto a inversores va primero
const ordenados = (inmuebles) => [...inmuebles].sort((a,b)=>Number(b.fields.available)-Number(a.fields.available))

export {datosInmueble,formatNumber,imagen,ordenados}
