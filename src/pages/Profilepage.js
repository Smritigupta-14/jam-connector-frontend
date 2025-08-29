import React, { useState } from "react";
import "./Profilepage.css"; // CSS import

export default function Profilepage() {
  const [role, setRole] = useState("musician");

  return (
    <div className="profile-container">
       
      <div className="profile-card">
         <h1 className="title">Create Profile</h1>
        

       
        <div className="form-group">
          <label>I am a</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="musician">Musician</option>
            <option value="listener">Listener</option>
          </select>
        </div>

        
        <div className="form-group">
          <label>Profile Picture</label>
          <input type="file" />
        </div>

        {role === "musician" ? (
          <>
            <div className="form-group">
              <label>Bio / About Me</label>
              <textarea rows="3"></textarea>
            </div>

            <div className="form-group">
              <label>Primary Instrument</label>
              <input type="text" placeholder="e.g. Guitar" />
            </div>

            <div className="form-group">
              <label>Music Genres</label>
              <div className="checkbox-group">
                {["Rock", "Jazz", "Classical", "Pop", "Hip-Hop"].map((g) => (
                  <label key={g}>
                    <input type="checkbox" /> {g}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Availability</label>
              <input type="text" placeholder="Weekends / Evenings" />
            </div>

            <div className="form-group">
              <label>Upload Music Links</label>
              <input type="url" placeholder="YouTube / SoundCloud URL" />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input type="text" placeholder="Enter your city" />
            </div>
          </>
        ) : (
          <>
            <div className="form-group">
              <label>Name</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Favorite Genres</label>
              <div className="checkbox-group">
                {["Rock", "Rock" , "Hip-Hop / Rap" , "R&B / Soul" , "Electronic / EDM" , "Jazz", "Blues", "Country" , "Folk" ,"Classical" , "Reggae" , "Latin" , "Afrobeat" , "K-Pop" ,"Bollywood / Indian pop" , "Punjabi" , "Sufi / Devotional"].map((g) => (
                  <label key={g}>
                    <input type="checkbox" /> {g}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>City</label>
              <input type="text" placeholder="Enter city" />
            </div>
          </>
        )}

        <button className="save-btn">Save Profile</button>
      </div>
    </div>
  );
}
