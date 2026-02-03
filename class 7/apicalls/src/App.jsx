import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar.jsx'


import React from 'react'

const App = () => {
  const [posts, setposts] = useState([])
   async function getlist() {
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if(!response.ok){
        throw new Error("Data fetch process is failed")
      }

      const data = await response.json()
      setposts(data)
    }catch{
      setposts(error.message)
    }
  }
  return (
    <div>
      <Navbar/>
      <div style={{width:"100%", background:"white",padding:"10px", margin:"auto", minHeight:"90vh"}}>
        <h1 style={{textAlign: "center"}}>List Rendering</h1>
        <div style={{display:"flex", justifyContent:"space-between",flexWrap:"wrap", gap:"20px"}}> 
          {posts.map(item=>{
            return( <div key={item.id} style={{border:"2px solid black", flexBasis:"32%", padding:"10px"}}>
              <h1 style={{fontSize:"20px", textTransform:"uppercase", marginBottom:"20px", color:"red"}} className='title'>{`${item.title}`}</h1>
              <div style={{fontSize:"16px", fontWeight:"550", marginBottom:"20px"}} className='userId id'>{`User id is ${item.userId} and this is an id ${item.id}`}</div>
              <p className='body'>{`${item.body}`}</p>
            </div>

            )
          })}
        </div>
        <button onClick={()=>{getlist();}} style={{textAlign:"center", display:"block",margin:"25px auto", border:"2px solid black", padding:"5px 20px", outline:"none",borderRadius:"5px"}}>Click me</button>
      </div>
      
    </div>
  )
}

export default App
