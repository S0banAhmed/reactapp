import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaMapMarkerAlt } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { getUserById } from './Api';

function getPostImageSrc(post) {
    if (post.images && post.images.length > 0) {
        const img = post.images[0];
        if (img.image_blob && img.image_blob.data) {
            const uint8Array = new Uint8Array(img.image_blob.data);
            let binary = '';
            for (let i = 0; i < uint8Array.length; i++) {
                binary += String.fromCharCode(uint8Array[i]);
            }
            const base64Image = btoa(binary);
            const mimeType = img.image_blob_type || 'image/jpeg';
            return `data:${mimeType};base64,${base64Image}`;
        }
        if (img.url) return img.url;
    }
    return '/images/garments/c1.jpg';
}

export default function CarDetails() {
    const location = useLocation(); // Should show { post: ... }
    const post = location.state?.post;
    // Fallback placeholder data
    const car = post || "N/A"


    // Get user info from Redux (auth)
    const auth = useSelector(state => state.auth);
    const userName = auth?.name || car.user;
    const userEmail = auth?.email || '';
    // Try to get contact number from user profile (if available)
    // You may want to use a selector for userDetails if you store it in Redux
    const contactNumber = auth?.contact_number || car.contact_number || car.contact || "N/A";
    // Use location from car.city_area (from PostAdvertismentForm), fallback to car.location
    const carLocation = car.city_area || car.location || "N/A";

    const navigate = useNavigate();

    // Fetch user details from DB
    const [userDetails, setUserDetails] = useState({ phone: "N/A" });
    useEffect(() => {
        if (car.user_id) {
            getUserById(car.user_id).then(data => {
                setUserDetails({
                    phone: data.contact_number || data.contact || "N/A",
                    name: data.name || 'N/A',
                    email: data.email || "N/A"
                });
            });
        }
    }, [car.user_id]);

    return(
        <>
        <Container>
            {/* Banner */}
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
                            left: "18%",
                            transform: "translate(-50%, -50%)",
                            height: "160px",
                            width: "300px",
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
                            Car Details
                        </span>
                    </div>
                </div>
            </div>

            {/* Car Details Section */}
            <Row className="mt-4">
                <Col md={8}>
                    <Card style={{ border: 'none' }}>
                        <Card.Body>
                            <Row className="align-items-center">
                                <Col md={2}>
                                    <img
                                        src={getPostImageSrc(car)}
                                        alt={car.name}
                                        style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 8 }}
                                    />
                                </Col>
                                <Col md={7}>
                                    <h4 style={{ fontWeight: 'bold', marginBottom: 0 }}>{car.name}</h4>
                                </Col>
                            </Row>
                            <hr />
                            <h5 style={{ fontWeight: 'bold', marginTop: 20 }}>Car Description</h5>
                            <p style={{ color: '#333', fontSize: 16 }}>{car.description}</p>
                            <h5 style={{ fontWeight: 'bold', marginTop: 20 }}>Features</h5>
                            <ul style={{ color: '#009966', fontSize: 15 }}>
                                {Array.isArray(car.features)
                                    ? car.features.map((feature, idx) => (
                                        <li key={idx} style={{ marginBottom: 4 }}>{feature}</li>
                                    ))
                                    : typeof car.features === 'string' && car.features
                                        ? <li>{car.features}</li>
                                        : <li>No features listed</li>
                                }
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card style={{ background: '#f6fffa', border: '1px solid #b2f5ea', borderRadius: 10 }}>
                        <Card.Body>
                            <h5 style={{ color: '#009966', fontWeight: 'bold', marginBottom: 18 }}>Advertisement Summary</h5>
                            <div style={{ marginBottom: 8 }}><b>{userDetails.name}</b></div>
                            { <div style={{ marginBottom: 8 }}>{userDetails.email}</div>}
                            <div style={{ marginBottom: 8 }}>{car.date}</div>
                            <div style={{ marginBottom: 8 }}><FaMapMarkerAlt style={{ marginRight: 6 }} />{carLocation}</div>
                            <div style={{ marginBottom: 8 }}>Price: <b> {car.price}</b></div>
                            <div style={{ marginBottom: 8 }}>Contact: {userDetails.phone}</div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
        </>
    );
}