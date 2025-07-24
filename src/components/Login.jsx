import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';      
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setToken } from '../store/auth/authSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Login({ show, handleClose }) {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const dispatch = useDispatch()
  
    const handleLogin = async (e) => {
      e.preventDefault()
      try {
        const res = await axios.post('http://localhost:5000/api/users/login', { email, password })
        if (res.data) {
          // setMes('login successful!');
          console.log(res.data)
          dispatch(setToken(res.data));
          toast.success('Login successful!');
          setTimeout(() => {
            handleClose();
            window.location.reload();
          }, 1200);
        } else {
          // setMes('Signup failed. Try again.');
          toast.error('Login failed. Try again.');
        }
      } catch (err) {
        toast.error('Login failed');
        console.log("Login Failed");
        console.log(err);
      }
    }




  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Login</Modal.Title>
          </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleLogin}>
            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
              <Form.Label column sm={2}>
                Email
              </Form.Label>
              <Col sm={10}>
                <Form.Control 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email" 
                />
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
              <Form.Label column sm={2}>
                Password
              </Form.Label>
              <Col sm={10}>
                <Form.Control 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                />
              </Col>
            </Form.Group>
            <Modal.Footer>
              <Button type='submit' variant="primary">Login</Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>
      <ToastContainer />
    </>
  );
}