import { useState } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Results from './pages/results'
import TypingTest from './pages/TypingTest'
import About from './pages/About'


function App() {


  return (
    <>

      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<TypingTest />} />
          <Route path='/results' element={<Results />} />
          <Route path='/about' element={<About />} />
        </Routes>
        <Footer />
      </Router>


    </>
  )
}

export default App
