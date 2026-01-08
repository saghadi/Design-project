import React from "react";
import Footerlogo from "../assets/main-logo.svg"

const Footer = () => {
  return (
    <footer class="site-footer" id="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand">
              <a href="#">
                <img src={Footerlogo} alt="" />
              </a>
            </div>

            <p class="about">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>

            <div class="social-row">
              <span class="social-label">Social Media :</span>
              <div class="social">
                <a href="#" aria-label="Instagram">
                  <i class="fa-brands fa-instagram"></i>
                </a>
                <a href="#" aria-label="X">
                  <i class="fa-brands fa-x-twitter"></i>
                </a>
                <a href="#" aria-label="YouTube">
                  <i class="fa-brands fa-youtube"></i>
                </a>
                <a href="#" aria-label="Facebook">
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
              </div>
            </div>
          </div>

          <div>
            <div class="section-title">Our Company</div>
            <ul class="links">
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
            </ul>
          </div>

          <div>
            <div class="section-title">Our Services</div>
            <ul class="links">
              <li>
                <a href="#">Web Design</a>
              </li>
              <li>
                <a href="#">Web Development</a>
              </li>
              <li>
                <a href="#">UX/UI Design</a>
              </li>
              <li>
                <a href="#">Website Redesign</a>
              </li>
              <li>
                <a href="#">Digital Marketing</a>
              </li>
              <li>
                <a href="#">Migration</a>
              </li>
              <li>
                <a href="#">Support &amp; Maintenance</a>
              </li>
            </ul>
          </div>

          <div>
            <div class="section-title">Hire Dedicated Developers</div>
            <ul class="links">
              <li>
                <a href="#">Hire Web Developers</a>
              </li>
              <li>
                <a href="#">Hire PHP Developers</a>
              </li>
              <li>
                <a href="#">Hire WordPress Developers</a>
              </li>
              <li>
                <a href="#">Hire HTML5 Developers</a>
              </li>
              <li>
                <a href="#">Hire CMS Developers</a>
              </li>
              <li>
                <a href="#">Hire Full Stack Developers</a>
              </li>
            </ul>
          </div>

          <div>
            <div class="section-title">Newsletter</div>
            <form class="newsletter" action="#" method="post">
              <div class="nl-row">
                <input
                  class="nl-input"
                  type="email"
                  placeholder="Email"
                  required
                />
                <button class="nl-btn" type="submit">
                  Submit
                </button>
              </div>

              <div class="trust">
                <div class="mini">
                  <i class="fa-solid fa-rotate"></i>
                  <span>reCAPTCHA</span>
                </div>
                <div class="mini">
                  <i class="fa-solid fa-a"></i>
                  <span>Aghadi infotech</span>
                </div>
              </div>
            </form>
          </div>
        </div>

        <a
          class="to-top"
          href="#footer"
          title="Back to top"
          aria-label="Back to top"
        >
          <i class="fa-solid fa-arrow-up"></i>
        </a>

        <div class="footer-bottom">
          <div>Copyright © 2012 - 2025</div>
          <div class="bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms Of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
