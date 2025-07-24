import React from 'react';
import '../App.css';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';

function Test() {
  return (
    <Container>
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
              top: "50%",
              left: "15%",
              transform: "translate(-50%, -50%)",
              height: "160px",
              width: "250px",
              border: "15px solid",
              borderImage: "linear-gradient(to left, transparent 75% , green 25%) 1",
              display: "flex",
              alignItems: "center", 
              justifyContent: "center",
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

      <Row className='m-5'>
        <Col md={3} >
          <img src="/images/qa/qa1.jpg" alt="Test" />
          <img src="/images/qa/qa3.jpeg" alt="Test" />  
          {/* <img src="/images/qa/qa1.jpg" alt="Test" /> */}
        </Col>
        <Col md={3} className='mt-5'>
          <img src="/images/qa/qa1.jpg" alt="Test" />
          <img src="/images/qa/qa3.jpeg" alt="Test" />  
          {/* <img src="/images/qa/qa1.jpg" alt="Test" /> */}
        </Col>
        <Col md={6}>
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

export default Test;

// #grad1 {
//   height: 200px;
//   width: 200px;
//   border: 10px solid;
//   border-image: linear-gradient(to left, transparent 75% , green 25%) 1;
// position: "absolute",
// top: "50%",
// left: "15%",
// transform: "translate(-50%, -50%)",
// height: "180px",
// width: "250px",
// border: "10px solid",
// borderImage: "linear-gradient(to left, transparent 75%, green 25%) 1",
// display: "flex",
// alignItems: "center",
// justifyContent: "center",