import { useState } from "react";
import axios from "axios";

export default function Register(){

 const [form,setForm] = useState({
  username:"",
  password:""
 });

 const register = async()=>{

  try{

   await axios.post(
    "http://localhost:5000/register",
    form
   );

   alert(
    "Registration Successful"
   );

   window.location="/";

  }
  catch(err){

   alert(
    err.response.data.message
   );

  }
 };

 return(

 <div className="container">

  <div className="card">

   <h2>Register</h2>

   <input
    placeholder="Username"
    onChange={(e)=>
     setForm({
      ...form,
      username:e.target.value
     })
    }
   />

   <input
    type="password"
    placeholder="Password"
    onChange={(e)=>
     setForm({
      ...form,
      password:e.target.value
     })
    }
   />

   <button
    onClick={register}
   >
    Register
   </button>

  </div>

 </div>
 );
}