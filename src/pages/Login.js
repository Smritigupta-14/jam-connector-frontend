import React from 'react'
import './Login.css'


const Login = () => {
  return (
    <div className='login-container'>
     
      <h2>Welcome Back! Champ</h2>
      <form className="login-form">
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
        <p>
          New here? Join Now
        </p>
      </form>
      
    </div>
  )
}

export default Login