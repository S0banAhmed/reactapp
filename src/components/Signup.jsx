import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';      
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

export default function Signup({ show, handleClose }) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Signup</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
                <Form.Group as={Col} controlId="formGridName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter Name" />
                </Form.Group>
            <Form.Group className="mb-3" controlId="formGridEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control placeholder="Enter Email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridAPIKey">
                <Form.Label>API Key</Form.Label>
                <Form.Control placeholder="Enter API Key" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridLoginID">
                <Form.Label>Login ID</Form.Label>
                <Form.Control placeholder="Enter Login ID" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control placeholder="Enter Password" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridSecurityQuestion">
                <Form.Label>Security Question</Form.Label>
                <Form.Control placeholder="Enter Security Question" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridSecurityAnswer">
                <Form.Label>Security Answer</Form.Label>
                <Form.Control placeholder="Enter Security Answer" />
            </Form.Group>
            <Form.Group as={Col} controlId="formGridStartDate">
                <Form.Label>Birth Date</Form.Label>
                <Form.Control type="date" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridContactNumber">
                <Form.Label>Contact Number</Form.Label>
                <Form.Control placeholder="Enter Contact Number" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridImage">
                <Form.Label>Upload Image</Form.Label>
                <Form.Control type="file" />
            </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary">Signup</Button>
      </Modal.Footer>
    </Modal>
  );
}