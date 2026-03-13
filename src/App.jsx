import Navbar from "./components/Navbar"
import BottomNav from "./components/BottomNav"
import SOSButton from "./components/SOSButton"

import Home from "./pages/Home"
import Health from "./pages/Health"
import Emergency from "./pages/Emergency"
import Profile from "./pages/Profile"

import { Routes, Route } from "react-router-dom"

function App(){

  return(

    <div>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/health" element={<Health/>}/>
        <Route path="/emergency" element={<Emergency/>}/>
        <Route path="/profile" element={<Profile/>}/>

      </Routes>

      <SOSButton/>

      <BottomNav/>

    </div>

  )

}

export default App