import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useState } from "react";
import EditUserProfile from "./EditUserProfile";  
import PostAdvertismentForm from "./PostAdvertismentForm";

const user = {
    name: "Soban Ahmed",
    email: "sobanreaheel786.com",
    contact: "0300-1234567",
    birthDate: "2002-11-18",
    image: "/images/qa/qa1.jpg",
  };
  
  const ads = [
    {
      title: "Mercedes-Benz C-Class Cabriolet",
      image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&w=400",
      description:
        "The Mercedes-Benz C-Class Cabriolet is a luxurious and elegant convertible that offers a perfect blend of performance, comfort, and style. With its refined design and powerful engine options, the C-Class Cabriolet provides an enjoyable driving experience with the added pleasure of open-air motoring. The convertible top operates seamlessly, and the interior is outfitted with premium materials and advanced technology for a sophisticated driving environment.",
      price: "6800000",
      city: "Pishin Valley",
    },
    {
      title: "Subaru Forester",
      image: "https://images.pexels.com/photos/170782/pexels-photo-170782.jpeg?auto=compress&w=400",
      description:
        "The Subaru Forester is a reliable and capable crossover that offers a perfect blend of performance, comfort, and advanced features. With its rugged design and efficient engine, the Forester provides a smooth and confident driving experience. The spacious interior and flexible cargo space make it ideal for families and outdoor enthusiasts. The Forester features a range of advanced safety and technology features, ensuring a connected and convenient drive. Inside, the Forester offers a comfortable and well-appointed cabin with high-quality materials and innovative features, making every journey enjoyable.",
      price: "4700000",
      city: "Jiwani",
    },
    {
      title: "Nissan Rogue",
      image: "https://images.pexels.com/photos/24353/pexels-photo.jpg?auto=compress&w=400",
      description:
        "The Nissan Rogue is a versatile and practical crossover that offers a perfect blend of comfort, efficiency, and advanced features. With its modern design and efficient engine, the Rogue provides a smooth and confident driving experience. The spacious interior and flexible cargo space make it ideal for families and outdoor adventures. The Rogue features a range of advanced safety and technology features, ensuring a safe and connected drive. Inside, the Rogue offers a comfortable and well-equipped cabin with high-quality materials and innovative features, making every journey enjoyable.",
      price: "4500000",
      city: "Mallipar",
    },
    {
      title: "Honda CR-V",
      image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&w=400",
      description:
        "The Honda CR-V is a versatile and practical crossover that offers a perfect blend of comfort, efficiency, and advanced features. With its spacious interior and flexible cargo space, the CR-V is ideal for both families and adventure seekers. The CR-V features a range of advanced safety and technology features, ensuring a connected drive that provides a smooth and responsive driving experience.",
      price: "4800000",
      city: "Askari V",
    },
  ];
export default function UserProfile() {
const [showPostAdvertismentForm, setShowPostAdvertismentForm] = useState(false);
const handleOpenPostAdvertismentForm = () => setShowPostAdvertismentForm(true);
const handleClosePostAdvertismentForm = () => setShowPostAdvertismentForm(false);
const [showEditUserProfile, setShowEditUserProfile] = useState(false);
const handleOpenEditUserProfile = () => setShowEditUserProfile(true);
const handleCloseEditUserProfile = () => setShowEditUserProfile(false);
  return (
    <>
    <Container className="py-4" style={{ background: "#f6fff9", minHeight: "100vh" }}>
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
            User Profile    
          </span>
        </div>
      </div>
    </div> 

      <Row>
        {/* Profile Card */}
        <Col md={3}>
          <Card className="mb-4" style={{ borderRadius: 16 }}>
            <Card.Body className="text-center">
              <img
                src={user.image}
                alt="Profile"
                className="rounded-circle mb-3"
                style={{ width: 100, height: 100, objectFit: "cover", border: "4px solid #00b386" }}
              />
              <h4>{user.name}</h4>
              <div className="mb-2" style={{ fontSize: 14 }}>
                <div><b>Email:</b> {user.email}</div>
                <div><b>Contact Number:</b> {user.contact}</div>
                <div><b>Birth Date:</b> {user.birthDate}</div>
              </div>
              <div className="d-flex justify-content-center gap-2 mt-3">
                <Button variant="success" onClick={handleOpenEditUserProfile}>Edit Info</Button>
                <Button variant="primary">Logout</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
        {/* Posted Advertisements */}
        <Col md={9}>
          <h3 className="mb-4" style={{ color: '#00b386', fontWeight: 600 }}>Posted Advertisements</h3>
          {ads.map((ad, idx) => (
            <Card className="mb-4" key={idx} style={{ borderRadius: 12 }}>
              <Card.Body>
                <Row>
                  <Col md={4} className="d-flex align-items-center justify-content-center">
                    <img
                      src={ad.image}
                      alt={ad.title}
                      style={{ width: "100%", maxWidth: 180, height: 110, objectFit: "cover", borderRadius: 8 }}
                    />
                  </Col>
                  <Col md={8}>
                    <h5 style={{ fontWeight: 600 }}>{ad.title}</h5>
                    <p style={{ fontSize: 14 }}>{ad.description}</p>
                    <div className="mb-2"><b>Price:</b> {ad.price}</div>
                    <div className="mb-2"><b>City Area:</b> {ad.city}</div>
                    <div className="d-flex gap-2">
                      <Button variant="danger" size="sm">Delete</Button>
                      <Button variant="success" size="sm" onClick={handleOpenPostAdvertismentForm}>Edit</Button>
                      <Button variant="outline-success" size="sm">View More</Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
    <EditUserProfile show={showEditUserProfile} handleClose={handleCloseEditUserProfile} />
    <PostAdvertismentForm show={showPostAdvertismentForm} handleClose={handleClosePostAdvertismentForm} />
    </>
  );
}