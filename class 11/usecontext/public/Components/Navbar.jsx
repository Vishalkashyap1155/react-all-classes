import React from 'react'
import Components1 from './Components1.jsx'
const Navbar = ({count}) => {
  return (
    <div>
      i am a Navbar
      <Components1 count = {count}/>
    </div>
  )
}

export default Navbar
