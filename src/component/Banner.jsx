import React, { useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Banner() {
  // const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="banner-warpper">
      <Container>
        <div className="banner-content">
          <div className="banner-title title-box">
            <span>Simplify your workflow</span>
            <h1>Enhance Your Financial Control With Designer</h1>
            <p>
              Streamline your business's financial management with our
              intuitive, scalable SaaS platform. Designed for U.S. enterprises.
            </p>
          </div>
          <div className="banner-btn btn-free-trial">
            <Link to="/about">Get started</Link>
          </div>
          {/* <button type="button" onClick={() => setShowPopup(true)}>
            Get started
          </button> */}
        </div>

        {/* {showPopup && (
          <div className="popup">
            <div className="popup-box">
              <h3>Welcome</h3>
              <p>This is popup content.</p>

              <button type="button" onClick={() => setShowPopup(false)}>
                Close
              </button>
            </div>
          </div>
        )} */}
      </Container>
    </div>
  );
}

