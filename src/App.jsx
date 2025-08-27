import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Body from './components/Body.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'  
function App() {
  
  return (
    <>
    <div className="container">
    <Header className="navbar"/>
    <Body className="main"/>
    <Footer className="footer"/>
      </div>
     
    </>
  )
}

export default App
