import {Route, Routes} from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  
  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element= {<Home/>} />
      <Route path='/About' element= {<About/>} />
      <Route path='*' element= {<NotFound/>} />
    </Routes>
    </>
  )
}

export default App
