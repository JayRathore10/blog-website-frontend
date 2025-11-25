import { useState } from 'react';
import axios from "axios";
import "./SignIn.css";
export function SignIn() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("€");

  const submitHandler = async (e) => {
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:3000/api/auth/login" , {
        email , 
        password 
      })
      console.log("Login Successfully"  , response.data);
      alert("Login Successfully");
    }catch(err){
      alert("Something went wrong");
      console.log(err);
    }
  }

  return (
    <>
      <main className='main'>
        <div className="heading">
          <h1 className="main-heading">Welcome Back</h1>
          <h3 className="sub-heading">Enter your Details to login</h3>
        </div>
        <form onSubmit={submitHandler}>
          <input
            type="text"
            name="email"
            placeholder="Email"
            className="input"
            onChange={(e) => { setEmail(e.target.value) }}
          />
          <input
            type="text"
            name="password"
            placeholder="Password"
            className="input"
            onChange={(e) => { setPassword(e.target.value) }}
          />
          <button type="submit" className="sub-btn">Login</button>
        </form>
        <section className="sec-signup">
          <p className="acc-para">Don't have an account?</p>
          <a className="signup-link" href="">Sign Up</a>
        </section>
      </main>
    </>
  );
}
