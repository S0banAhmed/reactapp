import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function ContactUs() {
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
            Contact Us
          </span>
        </div>
      </div>
    </div>
    <h1 className="text-center mt-5 , text-bold">Contact for any query</h1>
    <Row className="m-5">
      <Col md={4}>
        <button className="btn btn-success" style={{width: "100%", height: "70px"}}><span className="me-2"><FontAwesomeIcon icon={faLocationDot} /></span>Gulberg 3, Lahore</button>
      </Col>
      <Col md={4}>
        <button className="btn btn-success" style={{width: "100%", height: "70px"}}><span className="me-2"><FontAwesomeIcon icon={faEnvelope} /></span>evs@gmail.com</button> 
      </Col>
      <Col md={4}>
        <button className="btn btn-success" style={{width: "100%", height: "70px"}}><span className="me-2"><FontAwesomeIcon icon={faPhone} /></span>0300-1234567</button>   
      </Col>
    </Row>
    <Row className="mb-5">
      <Col md={6}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13613.123456789!2d74.3436!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904ddc6e8b1b1%3A0x7e8b1b1b1b1b1b1b!2sEVS%20Training%20Institute%20Lahore!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="EVS Training Institute Lahore Location"
        ></iframe>
      </Col>
      <Col md={6}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <p style={{ marginBottom: '18px' }}>
            For any inquiries, assistance, or feedback, please fill out our contact form below. Our team is committed to responding promptly to ensure your experience with PakClassified is exceptional.
          </p>
          <form>
            <div className="row mb-3">
              <div className="col">
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="col">
                <input type="email" className="form-control" placeholder="Your Email" />
              </div>
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Subject" />
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows="4" placeholder="Leave a message here"></textarea>
            </div>
            <button type="submit" className="btn btn-success w-100" style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Send Message</button>
          </form>
        </div>
      </Col>
    </Row>

    </Container>
  );
}