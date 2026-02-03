import React from 'react'
import Feeting from './Feeting'

const Navabar = (props) => {
  return (
    <div>
      <div className="logo">{props.logoText}</div>
      <ul>
        <li>Home</li>
        <li>Contact us</li>
        <li>About Us</li>
      </ul>
      <Feeting/>
    </div>
  )
}

export default Navabar
