import React, { useState } from 'react';
import './LoginSignUp.css';

import user_icon from '../Assets/person.png';
import email_icon from '../Assets/email.png';
import password_icon from '../Assets/password.png';

const LoginSignUp = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    // Container wrapper
    <div className="container">

      
      {/* Header */}
      <div className="header"> 
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      {/*====================== User Inputs ======================*/}
      <div className="inputs">
        {/* User Name Input */}
        {action === "Login" ? (
          <div></div>
        ) : (
          <div className="input">
            <img src={user_icon} alt="" />
            <input type="text" placeholder="Name" />
          </div>
        )}

        {/*====================== User Email Input ======================*/}
        <div className="input">
          <img src={email_icon} alt="" />
          <input type="email" placeholder="Email" />
        </div>        

        {/*====================== User Password Input ======================*/}
        <div className="input">
          <img src={password_icon} alt="" />
          <input type="password" placeholder="Password" />
        </div>
      </div> 

      {/*====================== Forgot Password Section ======================*/}
      {action === "Sign Up" ? (
        <div></div>
      ) : (
        <div className="forgot-password">
          Forgot Password? <span>Click Here</span>
        </div>
      )}

      {/*====================== Login and Sign Up Buttons ======================*/}
      <div className="submit-container">
        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={() => setAction("Login")}
        >
          Login
        </div>
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;

