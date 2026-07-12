import React from "react";
import { useState } from "react";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVideo, faXmark, faBars } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";

export default function landingPage() {
  const router = useNavigate();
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
          <p
            onClick={() => {
              router("/guestmeet");
            }}
          >
            Join as Guest
          </p>
          <p
            onClick={() => {
              router("/auth");
            }}
          >
            Register
          </p>
          <div
            onClick={() => {
              router("/auth");
            }}
            role="button"
          >
            <p>Login</p>
          </div>
        </div>
        <div className="menuIcon" onClick={() => setMenuOpen(!menuOpen)}>
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
        </div>
      </nav>
      {menuOpen && (
        <div className="mobileMenu">
          <p
            onClick={() => {
              router("/guestmeet");
            }}
          >
            Join as Guest
          </p>
          <p
            onClick={() => {
              router("/auth");
            }}
          >
            Register
          </p>
          <div
            onClick={() => {
              router("/auth");
            }}
            role="button"
          >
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
            <Link to={"/auth"}>Get Started</Link>
          </div>
          <br />
        </div>
        <div>
          <img src="/mobile.png" alt="" className="mobileImg" />
        </div>
      </div>
    </div>
  );
}
