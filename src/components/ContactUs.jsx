import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/company-queries/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
        toast.success("Your message has been sent!");
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setStatus("error");
        toast.error("There was an error sending your message. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      toast.error("There was an error sending your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
          src="/images/car/carousel new 2.jpeg"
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
          src="https://www.google.com/maps?q=EVS+Training+Institute+Lahore,+349+Lahore+–+Kasur+Rd,+Block+M+Gulberg+III,+Lahore,+75300&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="EVS Training Institute Lahore Location"
        />
      </Col>
      <Col md={6}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <p style={{ marginBottom: '18px' }}>
            For any inquiries, assistance, or feedback, please fill out our contact form below. Our team is committed to responding promptly to ensure your experience with PakClassified is exceptional.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col">
                <input type="text" className="form-control" placeholder="Your Name" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="col">
                <input type="email" className="form-control" placeholder="Your Email" name="email" value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Subject" name="subject" value={form.subject} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows="4" placeholder="Leave a message here" name="message" value={form.message} onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="btn btn-success w-100" style={{ fontWeight: 'bold', fontSize: '1.1rem' }} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          <ToastContainer />
        </div>
      </Col>
    </Row>

    </Container>
  );
}