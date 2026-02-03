import { useState } from 'react'

import './App.css'
import { useForm } from 'react-hook-form'

function App() {

    const {
    register,
    handleSubmit,
    setError,
    formState: { errors,isSubmitting },
  } = useForm()

  // const onSubmit = (data) => console.log(data)

  const delay = (d)=>{
    return new Promise((resolve, reject)=>{
      setTimeout(()=>{
        resolve()
      } , d * 1000)
    })
  }

    const onSubmit = async (data) =>{
    await delay(2)
      console.log(data)
      if(data.username !== "vishal"){
        setError("myForm", {message:"username is not matching to our database"})
      }

      if(data.username === "kashyap"){
        setError("blocked", {message:"sorry this user is blocked by missused"})
      }
    } 


  return (
    <>
 
<div className="container">
  {isSubmitting && <div>Loading...</div>}
  <form action=" " onSubmit={handleSubmit(onSubmit)}>
    <input placeholder='username' {...register("username",{
      required:{
        message:"This field is required",
        value: true
      } ,
      minLength: {
        value:3,
      message: "min length is 3"
      },
      maxLength:{
        value:8,
        message: "max length is 8"
        }
        })
        }  type="text" />
    {errors.username && <div style={{color:"red", fontSize:"12px"}}>{errors.username.message}
    
      </div>}
    <br />
    <input placeholder='password' {...register("password",{ required:{
        message:"This field is required",
        value: true
      } ,
      minLength: {
        value:7,
      message: "min length of password is 3"
      },})}  type="password"  />



        {errors.password && <div style={{color:"red", fontSize:"12px"}}>{errors.password.message}   </div>}

    <br />
    <input disabled= {isSubmitting} type="submit" value={"submit"} />

       {errors.myForm && <div style={{color:"red", fontSize:"12px"}}>{errors.myForm.message}   </div>}
          {errors.blocked && <div style={{color:"red", fontSize:"12px"}}>{errors.blocked.message}   </div>}
  </form>
</div>

    </>
  )
}

export default App
