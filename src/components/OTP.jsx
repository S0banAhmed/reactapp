import React, { useRef, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function OTP() {
  const OTP_LENGTH = 6;
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef([]);
  const [resendTimer, setResendTimer] = useState(0);
  const RESEND_COOLDOWN = 30; // seconds

  const location = useLocation();
  const email = location.state?.email;

  const handleChange = (e, idx) => {
    const value = e.target.value.replace(/[^A-Z0-9]/g, "");
    if (!value) return;
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    if (idx < OTP_LENGTH - 1 && value) {
      inputsRef.current[idx + 1].focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      if (otp[idx]) {
        const newOtp = [...otp];
        newOtp[idx] = "";
        setOtp(newOtp);
      } else if (idx > 0) {
        inputsRef.current[idx - 1].focus();
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputsRef.current[idx - 1].focus();
    } else if (e.key === "ArrowRight" && idx < OTP_LENGTH - 1) {
      inputsRef.current[idx + 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (paste.length) {
      const newOtp = paste.split("");
      while (newOtp.length < OTP_LENGTH) newOtp.push("");
      setOtp(newOtp);
      setTimeout(() => {
        const nextIdx = paste.length < OTP_LENGTH ? paste.length : OTP_LENGTH - 1;
        inputsRef.current[nextIdx].focus();
      }, 0);
    }
    e.preventDefault();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/otp', {
        email,
        otp: otp.join('')
      });
      if (response.status === 201) {
        toast.success('OTP verified! Account created.');
        setTimeout(() => {
          window.location.href = '/'; // redirect to home page
        }, 1200);
      } else {
        toast.error('OTP verification failed.');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'OTP verification failed.');
    }
  };

  React.useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    // Show toast if redirected from signup
    if (sessionStorage.getItem('showOtpToast') === '1') {
      toast.info('Check your email to verify your account.');
      sessionStorage.removeItem('showOtpToast');
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleResend = async () => {
    try {
      await axios.post('http://localhost:5000/api/users/resend-otp', { email });
      toast.success('A new OTP has been sent to your email.');
      setResendTimer(RESEND_COOLDOWN);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP.');
    }
  };

  return (
    <Container>
      <div>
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
              top: "50%",
              left: "23%",
              transform: "translate(-50%, -50%)",
              height: "160px",
              width: "450px",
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
              Email Verification
            </span>
          </div>
        </div>
      </div>

      {/* OTP UI */}
      <form onSubmit={handleSubmit} style={{ textAlign: "center", marginTop: "2rem" }}>
        <p style={{ fontSize: "1.5rem", margin: "2rem 0 1rem" }}>Enter OTP</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
          {[...Array(OTP_LENGTH)].map((_, i) => (
            <input
              key={i}
              type="tel"
              maxLength="1"
              value={otp[i]}
              onChange={e => handleChange(e, i)}
              onKeyDown={e => handleKeyDown(e, i)}
              onPaste={i === 0 ? handlePaste : undefined}
              ref={el => (inputsRef.current[i] = el)}
              style={{
                width: "50px",
                height: "50px",
                fontSize: "2rem",
                textAlign: "center",
                border: "2px solid #00b386",
                borderRadius: "5px",
                background: "#f8f9fa",
              }}
              autoComplete="one-time-code"
              inputMode="text"
              pattern="[A-Z0-9]{1}"
            />
          ))}
        </div>
        <Button type="submit" style={{ marginTop: "2rem", background: "#00b386", border: "none" }}>Verify OTP</Button>
        <div style={{ marginTop: "1rem" }}>
          <Button
            variant="link"
            onClick={handleResend}
            disabled={resendTimer > 0}
            style={{ color: resendTimer > 0 ? '#aaa' : '#00b386', textDecoration: 'underline', cursor: resendTimer > 0 ? 'not-allowed' : 'pointer' }}
          >
            Resend OTP{resendTimer > 0 ? ` (${resendTimer}s)` : ''}
          </Button>
        </div>
      </form>
      <ToastContainer />
      <br />
    </Container>
  );
}