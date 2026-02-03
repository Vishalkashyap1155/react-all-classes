import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
    <div className='card'>
      <h3>{props.cardTitle}</h3>
      <p>{props.cardDesc}</p>
      <img src="https://www.wisden.com/static-assets/images/players/3993.png?v=23.77" width={123} style={{border : `2px solid ${props.color}`, borderRadius: "5px", marginTop : "10px"}}/>
    </div>
  )
}

export default Card
