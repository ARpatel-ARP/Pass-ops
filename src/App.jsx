import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar.jsx'  
import Manager from './Components/Manager.jsx'
import Footer from './Components/Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Manager/>
    <Footer/>

    </>
  )
}

export default App
