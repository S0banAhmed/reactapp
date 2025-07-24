import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';      
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getUserById, updateProfile } from './Api';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function EditUserProfile({ show, handleClose }) {
  const { id } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    
    name: '',
    email: '',
    contact: '',
    birthDate: '',
    image: null,
  });
  const [initialImage, setInitialImage] = useState(null); // To store the existing image URL/blob

  useEffect(() => {
    if (show && id) {
      getUserById(id).then(data => {
        if (data) {
          setFormData({
            name: data.name || '',
            email: data.email || '',
            contact: data.contact_number || data.contact || '',
            birthDate: data.birth_date ? data.birth_date.split('T')[0] : (data.dob ? data.dob.split('T')[0] : ''),
            image: null, // Image handled separately for file input
          });
          // Handle existing image if it's a blob from the backend
          if (data.image && data.image.image_blob && data.image.image_blob.data) {
            const base64Image = btoa(String.fromCharCode(...new Uint8Array(data.image.image_blob.data)));
            const imageUrl = `data:${data.image.image_blob_type};base64,${base64Image}`;
            setInitialImage(imageUrl);
          } else if (data.image) {
            setInitialImage(data.image);
          }
        }
      }).catch(error => console.error("Error fetching user data:", error));
    }
  }, [show, id]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file' && files && files[0]) {
      setFormData(prevData => ({
        ...prevData,
        [name]: files[0]
      }));
      // Show preview of the new image
      const reader = new FileReader();
      reader.onload = (ev) => {
        setInitialImage(ev.target.result);
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData(prevData => ({
        ...prevData,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id) {
      alert("User ID not found. Cannot update profile.");
      return;
    }
    try {
      // Use FormData to send the image file and other fields
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('contact_number', formData.contact);
      formDataToSend.append('birth_date', formData.birthDate);
      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }
      // Send as multipart/form-data
      const response = await updateProfile(id, formDataToSend);
      if (response) {
        toast.success('Profile updated successfully!');
        setTimeout(() => {
          handleClose();
          window.location.reload();
        }, 1200);
        // You might want to refresh user data in Redux store here
      }
    } catch (error) {
      console.log(error)
      toast.error('Failed to update profile: ' + error.message);
      console.error("Error updating profile:", error);
    }
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
              <Row className="mb-3">
              </Row>
                  <Form.Group as={Col} controlId="formGridName">
                      <Form.Label>Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="Enter Name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                  </Form.Group>
              <Form.Group className="mb-3" controlId="formGridEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control 
                    type="email"
                    placeholder="Enter Email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridContactNumber">
                  <Form.Label>Contact Number</Form.Label>
                  <Form.Control 
                    type="text"
                    placeholder="Enter Contact Number" 
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                  />
              </Form.Group>
              <Form.Group as={Col} controlId="formGridStartDate">
                  <Form.Label>Birth Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                  />
              </Form.Group>
              <Form.Group controlId="formFile" className="mb-3">
                <Form.Label>Profile Image</Form.Label>
                <Form.Control type="file" name="image" onChange={handleChange} />
                {((formData.image && typeof formData.image !== 'string') || initialImage) && (
                  <img
                    src={formData.image && typeof formData.image !== 'string' ? URL.createObjectURL(formData.image) : initialImage}
                    alt="Current Profile"
                    style={{ width: '100px', height: '100px', objectFit: 'cover', marginTop: '10px' }}
                  />
                )}
              </Form.Group>
        <Modal.Footer>
          <Button variant="primary" type="submit">Save Changes</Button>
        </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}