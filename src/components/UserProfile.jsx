import React from "react";
import { Container, Row, Col, Button, Card, Modal } from "react-bootstrap";
import { useState } from "react";
import EditUserProfile from "./EditUserProfile";  
import EditAdvertismentForm from './EditAdvertisment';
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { getUserById, fetchUserAdvertisements, deleteAd } from "./Api";
import { logout as logoutAction } from '../store/auth/authSlice';
import { useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";

function getUserImageSrc(user) {
  if (user.images && user.images.length > 0) {
    const img = user.images[0];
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
  if (user.image && user.image.image_blob && user.image.image_blob.data) {
    const uint8Array = new Uint8Array(user.image.image_blob.data);
    let binary = '';
    for (let i = 0; i < uint8Array.length; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    const base64Image = btoa(binary);
    const mimeType = user.image.image_blob_type || 'image/jpeg';
    return `data:${mimeType};base64,${base64Image}`;
  }
  if (user.image_blob && user.image_blob.data) {
    const uint8Array = new Uint8Array(user.image_blob.data);
    let binary = '';
    for (let i = 0; i < uint8Array.length; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    const base64Image = btoa(binary);
    const mimeType = user.image_blob_type || 'image/jpeg';
    return `data:${mimeType};base64,${base64Image}`;
  }
  if (user.image) return user.image;
  return "/images/car/carousel new 2.jpeg";
}

export default function UserProfile() {
  const dispatch = useDispatch();
  const [showEditAdvertismentForm, setShowEditAdvertismentForm] = useState(false);
  const [selectedAd, setSelectedAd] = useState(null);
  const handleOpenEditAdvertismentForm = (ad) => {
    setSelectedAd(ad);
    setShowEditAdvertismentForm(true);
  };
  const handleCloseEditAdvertismentForm = () => {
    setShowEditAdvertismentForm(false);
    setSelectedAd(null);
  };
  const [showEditUserProfile, setShowEditUserProfile] = useState(false);
  const handleOpenEditUserProfile = () => setShowEditUserProfile(true);
  const handleCloseEditUserProfile = () => setShowEditUserProfile(false);
  const { id } = useSelector((state) => state.auth);

  const [userDetails, setUserDetails] = useState({ phone: "N/A", birthDate: "N/A", image: "/images/car/carousel new 2.jpeg", location: 'N/A' });
  const [ads, setAds] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adToDelete, setAdToDelete] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    dispatch(logoutAction());
    toast.info('You have been logged out successfully.');
    setTimeout(() => {
      navigate('/');
      window.location.reload();
    }, 2000);
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getUserById(id).then(data => {
        setUserDetails({
          name: data.name,
          email: data.email,
          phone: data.contact_number || data.contact || "N/A",
          location: data.location || 'N/A',
          birthDate: data.birth_date ? data.birth_date.split('T')[0] : (data.dob ? data.dob.split('T')[0] : "N/A"),
          image: getUserImageSrc(data)
        });
      });

      fetchUserAdvertisements(id).then(data => {
        console.log("Fetched ads:", data);
        if (data) {
          const processedAds = data.map(ad => {
            if (ad.images && ad.images.length > 0) {
              const image = ad.images[0];
              if (image.image_blob && image.image_blob.data) {
                const uint8Array = new Uint8Array(image.image_blob.data);
                let binary = '';
                for (let i = 0; i < uint8Array.length; i++) {
                  binary += String.fromCharCode(uint8Array[i]);
                }
                const base64Image = btoa(binary);
                const imageUrl = `data:${image.image_blob_type};base64,${base64Image}`;
                return { ...ad, image: imageUrl };
              }
            }
            return ad; // Return original ad if no valid image blob
          });
          setAds(processedAds);
        }
      }).catch(error => console.error("Error fetching user advertisements:", error));
    }
  }, [id]);
  
  return (
    <>
    <Container className="py-4" style={{ background: "#f6fff9", minHeight: "100vh" }}>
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
                            left: "20%",
                            transform: "translate(-50%, -50%)",
                            height: "160px",
                            width: "400px",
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
                            User Dashbord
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
                src={userDetails.image}
                alt="Profile"
                className="rounded-circle mb-3"
                style={{ width: 100, height: 100, objectFit: "cover", border: "4px solid #00b386" }}
              />
              <h4>{userDetails.name}</h4>
              <div className="mb-2" style={{ fontSize: 14 }}>
                <div><b>Email:</b> {userDetails.email}</div>
                <div><b>Contact Number:</b> {userDetails.phone}</div>
                <div><b>Location:</b> {userDetails.location}</div>
                <div><b>Birth Date:</b> {userDetails.birthDate}</div>
              </div>
              <div className="d-flex justify-content-center gap-2 mt-3">
                <Button variant="success" onClick={handleOpenEditUserProfile}>Edit Info</Button>
                <Button  onClick={() => { handleLogout(); dispatch(logoutAction()); }} variant="primary">Logout</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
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
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          setAdToDelete(ad);
                          setShowDeleteModal(true);
                        }}
                      >
                        Delete
                      </Button>
                      <Button variant="success" size="sm" onClick={() => handleOpenEditAdvertismentForm(ad)}>Edit</Button>
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => navigate('/CarDetails', { state: { post: ad } })}
                      >
                        View More
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
    <EditUserProfile 
      show={showEditUserProfile} 
      handleClose={handleCloseEditUserProfile} 
      onUpdateSuccess={() => window.location.reload()} 
    />
    <EditAdvertismentForm 
      show={showEditAdvertismentForm} 
      handleClose={handleCloseEditAdvertismentForm} 
      ad={selectedAd} 
      onUpdateSuccess={() => window.location.reload()} 
    />
    <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Deletion</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Are you sure you want to delete this advertisement?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={async () => {
            try {
              const res = await deleteAd(adToDelete._id, id);
              if (res) {
                toast.success('Advertisement deleted successfully!');
                setShowDeleteModal(false);
                setTimeout(() => window.location.reload(), 1200);
              }
            } catch (err) {
              toast.error('Failed to delete advertisement.');
            }
          }}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
    <ToastContainer />
    </>
  );
}