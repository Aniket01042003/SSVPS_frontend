import Hero from "./Hero.jsx"
import Marquee from "./Marquee.jsx"
import Classes from "./Classes.jsx"
import Facilities from "./Facilities.jsx"
import Achievements from "./Achievement.jsx"
import Faculty from "./Faculty.jsx"
import Testimonials from "./Testimonials.jsx"
import Contact from "./Contact.jsx"
import { useEffect } from "react"
import Leadership from "./Leadership.jsx"
import ResultSec from "./Results/ResultSec.jsx"

export default function Home({ setVal }) {

  useEffect(() => {
    setVal('Home');
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [setVal])

  return (
    <div className="bg-[#fdfaf4] text-gray-900 overflow-x-hidden">

      <Hero />

      <Marquee />

      {/* <Achievements /> */}
      <ResultSec/>

      <Leadership />

      <Classes />

      <Facilities />


      <Faculty />


      <Testimonials />

      <Contact />



    </div>
  )
}