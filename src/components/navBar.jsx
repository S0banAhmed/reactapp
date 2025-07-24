import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'; 
import { Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import PostAdvertismentForm from './PostAdvertismentForm';
import Login from './Login';
import Signup from './Signup';
import Dropdown from 'react-bootstrap/Dropdown';
import { useEffect } from 'react';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../store/auth/authSlice';
import { fetchCategories, getUserById } from './Api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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

function NavBar() {
  const [showAdModal, setShowAdModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const handleOpenAdModal = () => setShowAdModal(true);
  const handleCloseAdModal = () => setShowAdModal(false);
  const handleOpenLoginModal = () => setShowLoginModal(true);
  const handleCloseLoginModal = () => setShowLoginModal(false);
  const handleOpenSignupModal = () => setShowSignupModal(true);
  const handleCloseSignupModal = () => setShowSignupModal(false);
  const { id: userId } = useSelector((state) => state.auth);
  const [user, setUser] = useState({ name: '', image: '' });
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      if (userId) {
        try {
          const userData = await getUserById(userId);
          setUser({ name: userData.name, image: getUserImageSrc(userData) });
        } catch (err) {
          // handle error or logout
        }
      }
    };
    fetchUser();
    fetchCategories().then(data => {
      setCategories(data || []);
    });
  }, [userId]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    dispatch(logoutAction());
    toast.info('You have been logged out successfully.');
    setTimeout(() => {
      navigate('/');
      window.location.reload();
    }, 2000);
  };

  const handleViewProfile = () => {
    window.location.href = '/UserProfile';
  };

  return (
    <>
    <Container>
      <div>
      </div>
      <div className="d-flex justify-content-end align-items-center p-2" style={{ background: '#f5f5f5' }}>
        {!isAuthenticated && (
          <>
            <button className='btn btn-success' onClick={handleOpenLoginModal}>Login</button>
            <button className='btn btn-success' onClick={handleOpenSignupModal}>Signup</button>
          </>
        )}
        {isAuthenticated && (
          <Dropdown align="end">
            <Dropdown.Toggle
              id="dropdown-avatar"
              style={{
                border: 'none',
                background: 'none',
                padding: 0,
                margin: 0,
                cursor: 'pointer',
                lineHeight: 0
              }}
            >
              <Image
                src={user.image || "/images/car/carousel new 2.jpeg"}
                roundedCircle
                width={40}
                height={40}
                alt="User Avatar"
                style={{ objectFit: 'cover' }}
              />
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Header>{user.name || 'User'}</Dropdown.Header>
              <Dropdown.Item onClick={handleViewProfile}>View Profile</Dropdown.Item>
              <Dropdown.Item onClick={() => { handleLogout(); dispatch(logoutAction()); }}>Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        )}
      </div>
      </Container>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand as={Link} to="/">PakClassified</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/AboutUs">About Us</Nav.Link>
              <NavDropdown title="Categories" id="basic-nav-dropdown">
                {categories.map(cat => (
                  <NavDropdown.Item
                    key={cat._id}
                    as={Link}
                    to={`/carCategories?category=${encodeURIComponent(cat.title)}`}
                    style={{ color: '#00b386', fontWeight: 500 }}
                  >
                    {cat.title}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
              <Nav.Link as={Link} to="/ContactUs">Contact Us</Nav.Link>
            </Nav>
            <div className="d-flex align-items-center gap-3 ms-3">
              <Button variant="success" size="lg" className="d-flex align-items-center gap-2" onClick={handleOpenAdModal}>
                Post Advertisement
                <FontAwesomeIcon icon={faArrowRight} />
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <PostAdvertismentForm show={showAdModal} handleClose={handleCloseAdModal} />
      <Login show={showLoginModal} handleClose={handleCloseLoginModal} />
      <Signup show={showSignupModal} handleClose={handleCloseSignupModal} />
      <ToastContainer />
    </>
  );
}

export default NavBar;