import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'; 
import { Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import PostAdvertismentForm from './PostAdvertismentForm';
import Login from './Login';
import Signup from './Signup';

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

  return (
    <>
    <Container>
      <div>
      </div>
      <div className="d-flex justify-content-end align-items-center p-2" style={{ background: '#f5f5f5' }}>
        <button className='btn btn-success' onClick={handleOpenLoginModal}>Login</button>
        <button className='btn btn-success' onClick={handleOpenSignupModal}>Signup</button>
        <Image
          src="/images/qa/qa1.jpg"
          roundedCircle
          width={40}
          height={40}
          alt="User Avatar"
          style={{ objectFit: 'cover' }}
        />
      </div>
      </Container>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">PakClassified</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <NavDropdown title="Categories" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                  Another action
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">
                  Separated link
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="#contact">Contact</Nav.Link>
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
    </>
  );
}

export default NavBar;