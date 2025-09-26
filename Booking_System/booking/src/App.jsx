import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landingpage from './pages/landing.jsx'
import LandingPage2 from './pages/landing2.jsx';
import LandingPage3 from './pages/landing3.jsx';
import Landingpage4 from './pages/landing4.jsx'
import LandingPage5 from './pages/landing5.jsx';
import LandingPage6 from './pages/landing6.jsx';
import Navbar from './components/Navbar.jsx';
import './App.css'

const App=()=> {

  return (
    <div className='app'>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Landingpage/>}/>
          <Route path="/explore" element={<LandingPage2/>}/>
          <Route path="/tourss" element={<LandingPage3/>}/>
          <Route path="/tour/:id" element={<Landingpage4/>}/>
          <Route path="/addTour" element={<LandingPage5/>}/>
          <Route path="/addTour/:tourId" element={<LandingPage5/>}/>
          <Route path="/addTour/update" element={<LandingPage5/>}/>
           <Route path="/mytour" element={<LandingPage6/>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
