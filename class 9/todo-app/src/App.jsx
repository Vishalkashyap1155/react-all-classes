import { useState,useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
// ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'


function App() {
  // const [count, setCount] = useState(0)

  const [todo, setTodo] = useState("")


  // const [todos, setTodos] = useState([])

  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos")
  return savedTodos ? JSON.parse(savedTodos) : []
})



  const [showfinished, setshowfinished] = useState(true)



  const toggleFinished = (params) => {
    setshowfinished(!showfinished)
  }
  


  // useEffect(() => {
  //   let todoString = localStorage.getItem("todos")
  //   if(todoString){
  //   let todos = JSON.parse(localStorage.getItem("todos"));
  //   setTodos(todos)
  //   }
  // }, [])
  
  
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos))
}, [todos])  

  const saveTols = ()=>{
    // localStorage.setItem("todos", JSON.stringify(todos))
    console.log(todos,"hii")
  }

  const handelDelete = (e, id) => {
    console.log(id)
    let newTodos = todos.filter(item => item.id != id);
    setTodos(newTodos)
    saveTols()
  }



  const handelEdit = (e,id) => {
    let t = todos.filter(i=> i.id == id)
    setTodo(t[0].todo)
        let newTodos = todos.filter(item => item.id != id);
    setTodos(newTodos)
    saveTols()
  }


  const handelAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscomplete: false }])
    setTodo("")
    console.log("hiii")
    saveTols()
  }

  const handelChange = (e) => {
    setTodo(e.target.value)
  }

  const handelCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(todo => {
      return todo.id == id
    });
    let newTodos = [...todos];
    newTodos[index].iscomplete = !newTodos[index].iscomplete;
    setTodos(newTodos)
    saveTols()
  }

  return (
    <>
      <Navbar />
      <div className=' mx-3 container md:mx-auto my-5 rounded-xl bg-violet-200 p-3 min-h-[88vh] md:w-2/5'>
      <h1 className='font-bold text-center text-3xl'>i-Task Manage your todos at on place</h1>
        <div className="addTodo my-5 flex  gap-4 flex-col" >

          <h2 className='text-xl font-bold'>Add a Todo</h2>

<div className="flex">


          <input type="text" className='w-full rounded-full px-5 py-1'  onChange={handelChange} value={todo} />

          <button onClick={handelAdd} disabled={todo.length <= 3} className='bg-violet-800 mx-2 hover:bg-violet-950 p-4 py-2 text-sm font-bold text-white rounded-full disabled:bg-violet-950'>Save</button>
</div>
        </div>

        <input className='my-4'id='show' type="checkbox" onChange={toggleFinished} checked={showfinished} /> 
        
        <label htmlFor="show" className='mx-4'>Show Finished</label>
        <div className="h-[1px] opacity-25 w-[90%] mx-auto my-2 bg-black"></div>

        <h2 className='text-2xl  font-bold'>Your Todos</h2>
        <div className="todos ">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {
            return ( (showfinished || !item.iscomplete) && <div key={item.id} className="todo flex my-3 justify-between">

                <div className='flex gap-5'>
                  <input onChange={handelCheckbox} type="checkbox" name={item.id}  checked={item.iscomplete} />
                  <div className={item.iscomplete ? "line-through" : ""}>{item.todo}</div>

                </div>

                <div className="buttons flex h-full">

                  <button onClick={(e)=>handelEdit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>

                  <button onClick={(e) => handelDelete(e, item.id)} name={item.id} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete /></button>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default App
