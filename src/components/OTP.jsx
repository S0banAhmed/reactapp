import React from "react";
import { Container } from "react-bootstrap";

export default function OTP() {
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
            Email Verification
          </span>
        </div>
      </div>

      {/* OTP UI */}
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <p style={{ fontSize: "1.5rem", margin: "2rem 0 1rem" }}>Enter OTP</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
          {[...Array(6)].map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength="1"
              disabled
              style={{
                width: "50px",
                height: "50px",
                fontSize: "2rem",
                textAlign: "center",
                border: "2px solid #00b386",
                borderRadius: "5px",
                background: "#f8f9fa",
              }}
            />
          ))}
        </div>
      </div>
    </div>
    <br />
    </Container>
  );
}