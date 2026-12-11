import React from 'react'
import GsapBox from './components/GsapBox'
import GsapScroll from './components/GsapScroll'
import Typing from './components/Typing'
import Typing2 from './components/Typing2'
import FadeUp from './components/FadeUp'
import Parallax from './components/Parallax'
import './App.css'

const App = () => {
  return (
    <>
      <Parallax />
      <GsapBox />
      <FadeUp />
      <Typing />
      <Typing2 />
      <GsapScroll />
    </>
  )
}

export default App
