import React from "react";
import "./Signup.css";


const Signup = () => {
  return (
    <div className="signup-container">
        <h2>Create Account</h2>
      <div className="signup-box">
      
        <form>
          <input type="text" placeholder="Full Name" required />
          <br />
          <input type="email" placeholder="Email" required />
          <br />
          <input type="password" placeholder="Password" required />
          <br />
          <input type="password" placeholder="Confirm Password" required />
          <br />
          <button type="submit">Sign Up</button>
        </form>
        <p>
          already have an account? Login
        </p>
      </div>
    </div>
  );
};

export default Signup;