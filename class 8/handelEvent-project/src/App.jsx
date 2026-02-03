import { useState } from "react";


import React from 'react'

const App = () => {
  const [form, setForm] = useState({})

  function handelchange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  return (
    <div>
    <input type="text" name="email" value={form.email? form.email: ""} onChange={handelchange}/>
    <input type="text" name="phone" value={form.phone? form.phone:""}  onChange={handelchange}/>
    </div>
  )
}

export default App
