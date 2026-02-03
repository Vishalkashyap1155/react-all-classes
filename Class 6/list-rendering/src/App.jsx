import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [showBtn, setshowBtn] = useState(false);
  const [todos, settodos] = useState([
    {
      title : "Hey",
      desc : "i am a todo"
    },
    {
      title : "Hey Another todo",
      desc : "i am a good todo too"
    },
    {
      title : "Hey i am a grocery todo",
      desc : "i am a good todo but i am a grocery todo"
    }
  ]);

  const Todo  = ({todo})=>{
    return(
      <>
      <div>
        {todo.title}
      </div>

      <div>
        {todo.desc}
      </div>
      </>
    )}

  return (
    <>
      <div>
        <h3 className="text-shadow-inherit">Hello world!</h3>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      {/* <Todo/> */}
      {todos.map(todo=>{
        return <Todo todo = {todo}/>
      })}
      <h1>Vite + React</h1>
      {showBtn ? <button>Show btn is true</button> : <button>Show btn is false</button>}

      {/* {showBtn && <button>show btn is true</button> } */}
      <div className="card">
        <button onClick={() => setshowBtn(!showBtn)}>
          Toggle show Btn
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
