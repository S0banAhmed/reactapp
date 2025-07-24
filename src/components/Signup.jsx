import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';      
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

export default function Signup({ show, handleClose }) {

  const navigate = useNavigate();

  const [formdata, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirm_password: '',
    security_question: '',
    security_answer: '',
    contact_number: '',
    location: '',
    user_name: '',
    birth_date: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  function handleSignup(e) {
    e.preventDefault();
    if (formdata.password !== formdata.confirm_password) {
      toast.error('Passwords do not match');
      return;
    }
    // Use FormData for file upload
    const data = new FormData();
    Object.entries(formdata).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        data.append(key, value);
      }
    });
    axios.post('http://localhost:5000/api/users/register', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then(res => {
        if (res.status === 200 || res.status === 201) {
          // toast.success('Signup successful!');
          setTimeout(() => {
            handleClose();
            sessionStorage.setItem('showOtpToast', '1');
            navigate('/otp', { state: { email: formdata.email } });
          }, 1200);
        } else {
          toast.error('Signup failed. Try again.');
        }
      })
      .catch(err => {
        if (err.response?.status === 422) {
          const errors = err.response.data.errors;
          const messages = errors.map(e => e.msg).join('\n');
          toast.error('Validation errors:\n' + messages);
        } else {
          toast.error('Error: ' + (err.response?.data?.message || err.message));
        }
      });
  }

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Signup</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSignup}>
            <Row>
              <Col>
                <Form.Group className="mb-3" controlId="formGridName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formdata.name}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridEmail">

                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formdata.email}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridPassword">
      
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formdata.password}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridConfirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirm_password"
                    placeholder="Confirm Password"
                    value={formdata.confirm_password}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridLocation">
      
                  <Form.Label>Location</Form.Label>
                  <Form.Control
                    type="text"
                    name="location"
                    placeholder="Enter Location"
                    value={formdata.location}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-3" controlId="formGridContactNumber">
                  <Form.Label>Contact Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="contact_number"
                    placeholder="Enter Contact Number"
                    value={formdata.contact_number}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridBirthDate">
          
                  <Form.Label>Birth Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="birth_date"
                    value={formdata.birth_date}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridSecurityQuestion">
                  <Form.Label>Security Question</Form.Label>
                  <Form.Control
                    type="text"
                    name="security_question"
                    placeholder="Enter Security Question"
                    value={formdata.security_question}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridSecurityAnswer">
                  <Form.Label>Security Answer</Form.Label>
                  <Form.Control
                    type="text"
                    name="security_answer"
                    placeholder="Enter Security Answer"
                    value={formdata.security_answer}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridUserName">        
                  <Form.Label>User Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="user_name"
                    placeholder="Enter User Name"
                    value={formdata.user_name}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGridImage">
                  <Form.Label>Profile Image</Form.Label>
                  <Form.Control
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Modal.Footer>
              <Button variant="primary" type="submit">Signup</Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>
      <ToastContainer />
    </>
  );
}