import React from 'react'
import { memo } from 'react'

const Navbar = ({adjective, getAdjective}) => {
    console.log("Navbar is rendering bro")
  return (
    <div>
      hey i am a {adjective} Navbar
      <button>{getAdjective()}</button>
    </div>
  )
}

export default memo(Navbar)
