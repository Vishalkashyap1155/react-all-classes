import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [name, setName] = useState("Vishal")

  // const [form, setForm] = useState({email: "", phone: ""}) case 1

  const [form, setForm] = useState({})

  function handleClick(){
    alert("handel was clicked")
  }

  // function handelmouseover(){
  //   alert("mouse is over")
  // }

  function handelChange(e){
    // setName(e.target.value)
setForm({...form, [e.target.name]:e.target.value})// ye asynchronus hota h is liye print pahle ho jata h
console.log(form)
  }
  return (
    <>

    {/* <div onMouseOver={handelmouseover} className='red'>
      hey i am a red div
    </div> */}

    {/* <input value={name} type="text" onChange={handelChange} /> */}

<input type="text" name = "email" value={form.email? form.email:""} onChange={handelChange} />
<input type="text" name = "phone" value={form.phone? form.phone:""}  onChange={handelChange}/>

<button onClick={handleClick}>click me</button>
    </>
  )
}

export default App
