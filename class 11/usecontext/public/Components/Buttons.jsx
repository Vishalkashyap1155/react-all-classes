import React from 'react'
import { useEffect,useRef } from 'react'

const Buttons = ({count}) => {

    const red = useRef(null)

    useEffect(() => {
     if(red.current)
        {red.current.style.color = "red"}
    }, [])
    
  return (
    <div>
      hey this is button and count is <div ref = {red}> {count}</div>
    </div>
  )
}

export default Buttons
