import React from 'react'
import { useEffect } from 'react'

const Navbar = ({color}) => {

    //  case : 1 render on every changes 

      useEffect(() => {
        alert("I am render on every changes")  
    })

    //  case 2: reder on only one  time

    
      useEffect(() => {
        alert("I am render only one time")  
    }, [])

    // case 3: render on when value was changed

    useEffect(() => {
        alert("color was changed")  
    }, [color])

    //  example of clean up funciton

    useEffect(() => {
      alert("hell friends this my first render on this page and also firt render on aps.jsx")
    
      return () => {
        alert("component was unmounted")
      }
    }, [])
    
    
  return (
    <div>
     i am nav bar {color} color hehe
    </div>
  )
}

export default Navbar
