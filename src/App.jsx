import { useEffect, useState, Suspense, lazy } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"

import "./assets/css/normalize.css"
import "./assets/css/index.css"
import "./assets/css/header.css"
import "./assets/css/footer.css"
import "./assets/css/home.css"
import "./assets/css/inmuebles.css"
import "./assets/css/about.css"
import "./assets/css/blog.css"
import "./assets/css/contact.css"

import Header from "./components/Header"
import Footer from "./components/Footer/Footer"
import LoadError from "./components/LoadError"
import metaData from "./data/metaData"

const Home = lazy(()=> import("./pages/Home"))
const Investments = lazy(()=> import("./pages/Investments"))
const InvestmentDetail = lazy(()=> import("./pages/InvestmentDetail"))
const Blog = lazy(()=> import("./pages/Blog"))
const BlogArticle = lazy(()=> import("./pages/BlogArticle"))
const About = lazy(()=> import("./pages/About"))
const Contact = lazy(()=> import("./pages/Contact"))
const Faq = lazy(()=> import("./pages/Faq"))
const Error404 = lazy(()=> import("./pages/Error404"))
const Terms = lazy(()=> import("./pages/Terms"))
const CookiesPolitics = lazy(()=> import("./pages/CookiesPolitics"))

//* Cada página arranca desde arriba, venga del enlace que venga
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }) }, [pathname])
  return null
}

export default function App() {

  const [list,setList] = useState([])
  const [articles,setArticles] = useState([])
  const [investments,setInvestments] = useState([])

  const inmuebles = {list,setList,investments,setInvestments}
  const blog = {list,setList,articles,setArticles}

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <LoadError />
      <Suspense fallback={<main className="ancho"><p className="loading">Cargando...</p></main>}>
        <Routes>
          <Route path="/" element={<Home {...inmuebles} metaData={metaData.home} />} />
          <Route path="/inmuebles" element={<Investments {...inmuebles} metaData={metaData.investments} />} />
          <Route path="/inmuebles/:id" element={<InvestmentDetail {...inmuebles} metaData={metaData.investmentDetail} />} />
          <Route path="/blog" element={<Blog {...blog} metaData={metaData.blog} />} />
          <Route path="/blog/:id" element={<BlogArticle {...blog} metaData={metaData.blogArticle} />} />
          <Route path="/sobre-nosotros" element={<About metaData={metaData.about} />} />
          <Route path="/contacto" element={<Contact metaData={metaData.contact} />} />
          <Route path="/ayuda" element={<Faq metaData={metaData.faq} />} />
          <Route path="/terminos-y-condiciones" element={<Terms metaData={metaData.terms} />} />
          <Route path="/politica-de-cookies" element={<CookiesPolitics metaData={metaData.cookiesPolitics} />} />
          <Route path="/*" element={<Error404 metaData={metaData.error404} />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}
