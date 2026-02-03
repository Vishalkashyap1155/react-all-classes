import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
    <div>
      <div className="card" style={{overflow: "hidden", textAlign: "center"}}>
        <img src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=" width= {333} alt="" style={{border: "2px solid black"}} />
        <h1>{props.title}</h1>
        <p>{props.description}</p>

      </div>
    </div>
  )
}

export default Card
