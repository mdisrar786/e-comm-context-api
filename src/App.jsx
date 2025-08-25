import React,{useEffect,useState} from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css';
import axios from 'axios'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Products from './pages/Products'
import Navbar from './components/Navbar'
import Footer from './components/Footer';

function App() {
    const [location, setLocation] = useState();
     const [openDropdown, setOpenDropdown] = useState(false)
    const getLocation = async () => {
      navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords
      // console.log(latitude, longitude);
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url)
        // console.log(location)
        const exactLocation = location.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
        // console.log(exactLocation);

      } catch (error) {
        console.log(error);

      }
  })
}
    useEffect(() => {
    getLocation()
  }, [])


 

  return (
   <BrowserRouter>
   <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/products" element={<Products/>}/>
      </Routes>
       <Footer/>
    </BrowserRouter>
   
  )
}

export default App
