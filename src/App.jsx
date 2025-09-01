import { useState, useEffect } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Results from './pages/Results'
import TypingTest from './pages/TypingTest'
import About from './pages/About'


function App() {
  const [pressedLetters, setPressedLetters] = useState("")
  const [highlightedLetter, setHighlightedLetters] = useState([])
  const [time, setTime] = useState("")

  useEffect(() => {

    console.log("the time is", time)
  }, [time])

  return (
    <>

      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<TypingTest pressedLetters={pressedLetters} setPressedLetters={setPressedLetters} highlightedLetter={highlightedLetter} setHighlightedLetters={setHighlightedLetters} setTime={setTime} />} />
          <Route path='/results' element={<Results pressedLetters={pressedLetters} highlightedLetter={highlightedLetter} time={time} />} />
          <Route path='/about' element={<About />} />
        </Routes>
        <Footer />
      </Router>


    </>
  )
}

export default App
