import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import Home from '../component/Home.jsx'
import Footer from '../component/Footer.jsx';
import Navbar from '../component/Navbar/Navbar.jsx'
import ClassesTab from '../component/Classes/ClassesTab.jsx';
import Facility from '../component/Facilities/Facility.jsx';
import Events from '../component/Events/Events.jsx';
import EventDetails from '../component/Events/EventDetails.jsx';
import ContactTab from '../component/Contact/ContactTab.jsx';
import About from '../component/About/About.jsx';
import MandatoryDisclosure from '../component/MandatoryDisclosure/MandatoryDisclosure.jsx';
import Gallery from '../component/Gallery/Gallery.jsx';

export default function CustomeRoutes() {
  const [val, setVal] = useState('');

  return (
    <>
      <Navbar val={val} />
      <Routes>
        <Route path='/' element={<Home setVal={setVal} />} />
        <Route path='/about' element={<About setVal={setVal} />} />
        <Route path='/gallery' element={<Gallery setVal={setVal} />} />
        <Route path='/classes' element={<ClassesTab setVal={setVal} />} />
        <Route path='/facilities' element={<Facility setVal={setVal} />} />
        <Route path='/events' element={<Events setVal={setVal} />} />
        <Route path='/events/:id' element={<EventDetails setVal={setVal} />} />
        <Route path='/contact' element={<ContactTab setVal={setVal} />} />
        <Route path='/mandatory-disclosure' element={<MandatoryDisclosure setVal={setVal} />} />
      </Routes>
      <Footer />

    </>
  )
}
