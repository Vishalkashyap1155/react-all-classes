import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navabar from './components/Navabar.jsx'
import Feeting from './components/Feeting.jsx'

function App() {
  const[value,setValue] = useState(0)

  return (
    <>
      <div>
        <Navabar logoText = "code with vkr and team"/>
        
        <div className='value'>{value}</div>
    <button id="btn" onClick={() => setValue(value + 1)}>click me</button>
      </div>
  <Feeting/>
            </>
  )
}

export default App
