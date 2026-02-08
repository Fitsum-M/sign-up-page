import React, { useState } from "react";
import email_png from "./assets/email.png";
import password_png from "./assets/password.png";
import person_png from "./assets/person.png";
import './login.css'


const Login = () => {
    const[action,setAction]=useState("Sign Up")
  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
            {action==="Login"?<div></div>: <div className="input"><img src={person_png} alt="person" />
          <input type="text" placeholder="Name" />
        </div>
}
          
        <div className="input">
          <img src={email_png} alt="email" />
          <input type="email" placeholder="Email" />
        </div>

        <div className="input">
          <img src={password_png} alt="password" />
          <input type="password" placeholder="Password" />
        </div>

        <div className="lost">
          Lost Password? <span>Click Here</span>
        </div>

        <div className="submit-container">
          <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign Up</div>
          <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
        </div>
      </div>
    </div>
  );
};

export default Login;
