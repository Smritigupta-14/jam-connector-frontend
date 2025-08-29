import React from "react";

import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="homepage">
      <h1>
        FIND YOUR VIBE.
        <br />
        JAM YOUR TRIBE.
      </h1>
      <p> A platform for musicians to connect, jam, and collaborate.</p>

      <div className="button-container">
       
          <button>join as MUSICIAN</button>
        
        
          <button>join as LISTENER</button>
        
      </div>
    </div>
  );
};

export default Homepage;