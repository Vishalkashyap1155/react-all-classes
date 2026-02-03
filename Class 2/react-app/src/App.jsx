import Navbar from "./Components/Navbar.jsx"
import Footer from "./Components/Footer.jsx"
import Card from "./Components/Card.jsx"
function App() {


  return (
    <>
    <Navbar/>
 
    <div className="cards">
<Card title = "Title of card 1" description = "desc of card 1"/>
<Card title = "Title of card 2" description = "desc of card 2"/>
<Card title = "Title of card 3" description = "desc of card 3"/>
<Card title = "Title of card 4" description = "desc of card 4"/>
    </div>
      <Footer/>
    </>
  )
}

export default App
