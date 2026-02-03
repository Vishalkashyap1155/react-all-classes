import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
    <div className='card'>
      <h1>{props.cardTitle}</h1>
      <p style={{fontSize: "20px", fontWeight:"500", marginTop: "10px"}}>{props.cardDesc}</p>
    </div>
  )
}

export default Card
