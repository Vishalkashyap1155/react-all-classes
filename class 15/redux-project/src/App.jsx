import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import {useSelector, useDispatch} from 'react-redux'
import { increment, decrement, multiplyby } from './redux/counter/counterSlice'

function App() {
  const count = useSelector((state)=>state.counter.value)
  const distpatch = useDispatch()

  return (
    <>
    <Navbar/>
    <div>
      <button onClick={()=> distpatch(decrement())}>-</button>
      Currently count is {count}
      <button onClick={()=> distpatch(increment())}>+</button>
      <button onClick={()=> distpatch(multiplyby())}>multiplyby2</button>
      
    </div>
    </>
  )
}

export default App
