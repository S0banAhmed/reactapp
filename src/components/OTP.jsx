import React, { useRef, useState } from "react";

export default function OTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, "");
    if (!value) return;
    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Move focus to next input
    if (index < 5 && value) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      let newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1 style={{ fontWeight: "bold" }}>Email Verification</h1>
      <p style={{ fontSize: "1.5rem", margin: "2rem 0 1rem" }}>Enter OTP</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
        {otp.map((data, i) => (
          <input
            key={i}
            type="text"
            maxLength="1"
            value={data}
            onChange={e => handleChange(e.target, i)}
            onKeyDown={e => handleKeyDown(e, i)}
            ref={el => (inputs.current[i] = el)}
            style={{
              width: "50px",
              height: "50px",
              fontSize: "2rem",
              textAlign: "center",
              border: "2px solid #00b386",
              borderRadius: "5px"
            }}
          />
        ))}
      </div>
    </div>
  );
}
