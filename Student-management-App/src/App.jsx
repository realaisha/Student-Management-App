import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Students from './pages/Students.jsx'
import './App.css'

function App() {
  //const [count, setCount] = useState(0)

  return (
     <BrowserRouter>

      <ul>
        <li><Link to= "/">Home</Link></li>
        <li><Link to= "/students">Students</Link></li>
        <li><Link to= "/about">About</Link></li>
      </ul>


      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/students" element={<Students/>}/> 
        <Route path="/about" element={<About/>}/>
          
      </Routes>
      </BrowserRouter>

  )
}

export default App
