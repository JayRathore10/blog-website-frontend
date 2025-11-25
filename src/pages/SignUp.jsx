import { useState } from 'react';
import axios from "axios";
import './SignUp.css';

export function SignUp(){

  const [name, setName]= useState("");
  const [email , setEmail ] = useState("");
  const [userName ,setUserName] = useState("");
  const [age , setAge] = useState(0);
  const [password , setPassword] = useState("");

  const submitHandler = async (e)=>{
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:3000/api/auth/register" , {
        name , 
        userName , 
        email ,
        age , 
        password 
      } , {withCredentials : true})
      console.log(res.data);
      alert("New Account Created");
    }catch(err){
      alert("Something went Wrong")
      console.log(err);
    }
  }

  return(
    <>
      <main className="main">
        <div className="heading">
          <h1 className="main-heading">Sign Up</h1>
          <h3 className="sub-heading">Create your Account</h3>
        </div>
        <form onSubmit={submitHandler}>
          <input type="text" name="name" placeholder="Name" className="input"
            onChange={(e)=> setName(e.target.value)}
          />
          <input type="text" name="userName" placeholder="username" className="input" 
            onChange={(e) => setUserName(e.target.value)}
          />
          <input type="text" name="email" placeholder="Email" className="input"
            onChange={(e)=> setEmail(e.target.value)}
          />
          <input type="number" name="age" placeholder="Age" className="input" 
            onChange={(e)=> setAge(e.target.value)}
          />
          <input type="text" name="password" placeholder="Password" className="input" 
            onChange={(e)=>setPassword(e.target.value)}
          />
          <button type="submit" className="sub-btn">Sign up</button>
        </form>
        <section className="sec-signup">
          <p className="acc-para">Already have an account?
          </p>
          <a className="signup-link" href=""> Log in</a>
        </section>
      </main>    
    </>
  );
}