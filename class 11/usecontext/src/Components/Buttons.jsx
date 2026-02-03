import React, { useContext } from 'react'
import { useEffect,useRef } from 'react'
import { counterContext } from '../context/context'

const Buttons = () => {

const value = useContext(counterContext)

    
  return (
    <div>
          <button onClick={() => value.setCount((count) => count + 1)}>
          count is {value.count}
        </button>
    </div>
  )
}

export default Buttons
