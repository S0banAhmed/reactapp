import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";

export default function AboutUs() {
  return (
    <Container style={{ marginTop: "2rem" }}>
    <div>
      {/* Banner with overlayed heading */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "220px",
          overflow: "hidden",
        }}
      >
        <img
          src="/images/qa/qa1.jpg" // <-- Change this to your image path if needed
          alt="Banner"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "60px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            display: "inline-block",
            borderLeft: "8px solid #00b386",
            borderTop: "8px solid #00b386",
            borderBottom: "8px solid #00b386",
            borderRight: "none",
            padding: "0.5em 1.5em 0.5em 1em",
            borderTopLeftRadius: "8px",
            borderBottomLeftRadius: "8px",
            background: "rgba(0,0,0,0.0)",
          }}
        >
          <span
            style={{
              color: "#fff",
              fontWeight: "bold",
              fontSize: "2.5rem",
              margin: 0,
              display: "block",
              letterSpacing: "1px",
            }}
          >
            About Us
          </span>
        </div>
      </div>
      </div>
      <Row className="m-5 align-items-center">
        {/* Left: 2x2 image grid */}
        <Col md={6}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(2, 1fr)",
              gap: "0px",
              width: "100%",
              maxWidth: "420px",
              margin: "0 auto"
            }}
          >
            <img
            src="/images/qa/qa2.jpeg"
            alt="Car 1"
            style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }}
            ></img>
            <img
            src="/images/qa/qa1.jpg"
            alt="Car 2"
            style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" , marginTop: "25px" }}
            ></img>
            <img
            src="/images/qa/qa2.jpeg"
            alt="Car 3"
            style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }}
            ></img>
            <img
            src="/images/qa/qa1.jpg"
            alt="Car 4"
            style={{ width: "100%", height: "180px", objectFit: "cover", display: "block"}}
            ></img>
          </div>
        </Col>
        {/* Right: Text and features */}
        <Col md={6} className="d-flex flex-column justify-content-center">
          <h1 style={{ fontWeight: "bold", fontSize: "2.5rem" }}>
            PakClassified is a comprehensive online platform where users can browse, buy, sell, and compare cars
          </h1>
          <p style={{ marginTop: "1rem" }}>
            Welcome to PakClassified, your premier destination for all things automotive in Pakistan. Our platform is designed to offer a seamless experience for users looking to browse, buy, sell, and compare cars. Whether you are a car enthusiast or a first-time buyer, PakClassified is committed to making your car shopping journey smooth and hassle-free.
          </p>
          <ul style={{ listStyle: "none", padding: 0, marginTop: "1.5rem" }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <FaCheckCircle color="#00b386" style={{ marginRight: "8px" }} />
              Customer Support
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <FaCheckCircle color="#00b386" style={{ marginRight: "8px" }} />
              Technical Assistance
            </li>
            <li>
              <FaCheckCircle color="#00b386" style={{ marginRight: "8px" }} />
              Feedback and suggestion
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}