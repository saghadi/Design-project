import React from "react";
import { Container } from "react-bootstrap";
import Logo from "../assets/main-logo.svg";

const Header = () => {
  return (
    <header classNameName="header-main-box">
      <Container>
        <div className="nav-bar">
          <div className="main-logo">
            <a href="/" className="brand">
              <img src={Logo} alt="" />
            </a>
          </div>
          <nav className="main-nav">
            <ul>
              <li>
                <a href="#">Register</a>
              </li>
              <li>
                <a href="#">Hotel</a>
              </li>
              <li>
                <a href="#">Faculty</a>
              </li>
              <li>
                <a href="#">Sponsorships &amp; Exhibits</a>
              </li>
              <li className="has-dropdown">
                <a href="#">Video Library</a>
              </li>
            </ul>
          </nav>
          <div className="nav-cta">
            <a href="https://aghadiinfotech.com/" className="btn-free-trial">
              Free Trial
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
