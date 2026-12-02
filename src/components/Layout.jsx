import "../assets/css/Layout.css"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Botonwhatsapp from "./Botonwhatsapp"

export default function Layout(props) {
  const { children } = props

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header></Header>
      <main id="contenido">{children}</main>
      <Botonwhatsapp></Botonwhatsapp>
      <Footer></Footer>
    </>
  )
}
