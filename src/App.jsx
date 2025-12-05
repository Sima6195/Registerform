import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
 
const {register, handleSubmit}=useForm();

const [data, setData]= useState("");


  return (

    <div>
      <form onSubmit={handleSubmit((data) =>
      setData(JSON.stringify(data)))}>
      <input {...register("firstname", {required:true, maxLength:20}) }  placeholder="First Name"/>
       <br /> 
      <input {...register("surname", {required:true, maxLength:20})} placeholder="Surname"/><br />
      <input {...register("email", {required:true })} placeholder="Email"/><br />

      <select
      {...register("gender")}>
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="non-binary">Non-binary</option>
      <option value="other">Other</option>
      </select><br />
      <button type="submit" >Submit</button>
      </form>
      <p>{data}</p>
    </div>
  )
}

export default App