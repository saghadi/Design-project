import React from "react";
import { Col, Row } from "react-bootstrap";
import Manimg from "../assets/man-img.png";

const Digital = () => {
  return (
    <div className="digital-wrapper">
      <div className="container">
        <div className="digital-content-box">
          <div className="digital-main-box">
            <div className="about-content">
              <div className="digital-title title-box">
                <span>Digital Solutions </span>
                <h2>Transforming ideas into innovative tech-driven results</h2>
              </div>
            </div>
          </div>
          <div className="digital-content">
            <Row>
              <Col md={5}>
                <div className="digital-image">
                  <img src={Manimg} alt="" />
                </div>
              </Col>
              <Col md={7}>
                <div className="decoding-content">
                  <div className="cards-wrap">
                    <div className="card">
                      <p className="card-text">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry’s standard dummy text ever since the 1500s.
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry.
                      </p>
                      <div className="digital-eyebrow">
                        <h3 className="digital-title">Mustufa Patel</h3>
                        <span>CEO</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Digital;
