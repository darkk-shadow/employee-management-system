import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  let [user, setUser] = useState({
    email: "",
    password: "",
  });

  let { email, password } = user;

  let navigate = useNavigate();

  let handleChange = (e) => {
    let { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    console.log(email, password);
    if(email==="admin@gmail.com" && password=="1234")
      navigate("/add");
  else{
    alert("Invalid credentials");
  }
};

  return (
    <div className="loginPage">

      <div className="left">
        <h2>Welcome Back</h2>
      </div>

      <div className="right">
        <h1>Login</h1>

        <p>Enter your details to continue.</p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Enter your password"
          />

          <button type="submit">
            Login
          </button>

        </form>
      </div>

    </div>
  );
}

export default Login;