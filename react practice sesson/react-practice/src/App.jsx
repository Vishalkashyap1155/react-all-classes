import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import Card from "./Components/Card"

function App() {
  

  return (
    <>
    <Navbar/>
    <div className="cards">
      <Card cardTitle = "Title of card 1" cardDesc = "Description of card 1"/>
      <Card cardTitle = "Title of card 2" cardDesc = "Description of card 2"/>
      <Card cardTitle = "Title of card 3" cardDesc = "Description of card 3"/>
      <Card cardTitle = "Title of card 4" cardDesc = "Description of card 4"/>
      <Card cardTitle = "Title of card 5" cardDesc = "Description of card 5"/>
      <Card cardTitle = "Title of card 6" cardDesc = "Description of card 6"/>
      <Card cardTitle = "Title of card 7" cardDesc = "Description of card 7"/>
      <Card cardTitle = "Title of card 8" cardDesc = "Description of card 8"/>
      <Card cardTitle = "Title of card 9" cardDesc = "Description of card 9"/>
    </div>
    <Footer/>
    </>
  )
}

export default App
