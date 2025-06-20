import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';      
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

export default function EditUserProfile({ show, handleClose }) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Signup</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
            <Row className="mb-3">
            </Row>
                <Form.Group as={Col} controlId="formGridName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter Name" />
                </Form.Group>
            <Form.Group className="mb-3" controlId="formGridEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control placeholder="Enter Email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGridContactNumber">
                <Form.Label>Contact Number</Form.Label>
                <Form.Control placeholder="Enter Contact Number" />
            </Form.Group>
            <Form.Group as={Col} controlId="formGridStartDate">
                <Form.Label>Birth Date</Form.Label>
                <Form.Control type="date" />
            </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary">Save Changes</Button>
      </Modal.Footer>
    </Modal>
  );
}