import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Card from './Components/Card'

const App = () => {
  return (
    <div>
      <Navbar/>
      <div className='cards'>
        <Card cardTitle = "Card 1"  cardDesc = "card description 1"/>
        <Card cardTitle = "Card 2"  cardDesc = "card description 2"/>
        <Card cardTitle = "Card 3"  cardDesc = "card description 3"/>
        <Card cardTitle = "Card 4"  cardDesc = "card description 4"/>
        <Card cardTitle = "Card 5"  cardDesc = "card description 5" color = "red"/>
        <Card cardTitle = "Card 6"  cardDesc = "card description 6"/>
      </div>
      <Footer/>
    </div>
  )
}

export default App
