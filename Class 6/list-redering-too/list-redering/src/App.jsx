import { useState, useRef , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showBtn, setshowBtn] = useState(true)
  const [todos, settodos] = useState([
    {
      title : "hey this is the first title",
      desc : "this is the first desc"
    },
    {
      title : "hey this is the second title",
      desc : "this is the second desc"
    },
    {
      title : "hey this is the third title",
      desc : "this is the third desc"
    },
    {
      title : "hey this is the four titel",
      desc : "this is the four desc"
    }
  ])


// const Todo = ({todo}) =>{
//   return(<>
//   <div style={{border: "2px solid black", margin: "5px 0", borderRadius: "5px"}}>
//  <div>t{todo.title}</div>
//   <div>d{todo.desc}</div>
//   </div>
 
//   </>)
// }


  const ref = useRef()

  useEffect(() => {
    ref.current.style.background = "grey"
  
  })
  
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>

{todos.map(todo => {
// return <Todo key={todo.title} todo = {todo}/>

return(
 <div  key={todo.title} style={{border: "2px solid black", margin: "5px 0", borderRadius: "5px"}}>
 <div>t{todo.title}</div>
 <div>d{todo.desc}</div>
  </div>

)

})}
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      {/* {showBtn && <button>show btn true</button>} */}

      {showBtn ? <button style={{background : "green"}}>showbtn is true</button> : <button style={{background : "red"}}>showbtn is false</button>}
      <h1>Vite + React</h1>
      <div className="card">
        <button ref = {ref} onClick={() => setshowBtn(!showBtn)}>
        showBtn state
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      
    </>
  )
}

export default App
