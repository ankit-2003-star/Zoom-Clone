import React from "react";
import { useState } from "react";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVideo,faXmark,faBars } from "@fortawesome/free-solid-svg-icons";

export default function landingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="landingPageContainer">
      <nav>
        <div className="navHeader">
          <p>
            <FontAwesomeIcon icon={faVideo} className="videoIcon" />
            &nbsp;<span>NovaMeet</span>
          </p>
        </div>
        <div className="navList">
          <p>Join as Guest</p>
          <p>Register</p>
          <div role="button">
            <p>Login</p>
          </div>
        </div>
        <div className="menuIcon" onClick={() => setMenuOpen(!menuOpen)}>
            <FontAwesomeIcon
            icon={menuOpen ? faXmark : faBars}
          />
        </div>
      </nav>
      {menuOpen && (
        <div className="mobileMenu">
          <p>Join as Guest</p>
          <p>Register</p>
          <div role="button">
            <p>Login</p>
          </div>
        </div>
      )}
      <div className="landingMainContainer">
        <div>
          <h1>
            <span
              style={{
                background:
                  "linear-gradient(90deg, #00F5FF, #5CF6D6, #6BFF95, #C8FF73)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              Stay Close,
            </span>{" "}
            no matter the Distance
          </h1>
          <br />
          <p>High quality video calls that bring you closer to what matters.</p>
          <div role="button" className="getStarted">
            <a href="/home">Get Started</a>
          </div><br />
        </div>
        <div>
          <img src="/mobile.png" alt="" className="mobileImg" />
        </div>
      </div>
    </div>
  );
}
