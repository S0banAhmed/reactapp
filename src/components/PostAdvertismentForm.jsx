// PostAdvertisementForm.jsx
import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { fetchCategories } from './Api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function PostAdvertisementForm({ show, handleClose }) {
  const { id: user_id } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    features: '',
    start_date: '',
    end_date: '',
    category: '',
    city_area: '',
    type: '',
    image: null,
  });

  const [formErrorMessages, setFormErrorMessages] = useState('');
  const [loading, setLoading] = useState(false);
  const [mes, setMes] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories().then(data => {
      setCategories(data);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setFormErrorMessages('');
    if (!user_id) {
      toast.error('User not logged in.');
      setLoading(false);
      return;
    }
    if (!formData.type) {
      toast.error('Type is required.');
      setLoading(false);
      return;
    }

    const adData = new FormData();
    adData.append('name', formData.name);
    adData.append('price', formData.price);
    adData.append('description', formData.description);
    adData.append('features', formData.features);
    adData.append('start_date', formData.start_date);
    adData.append('end_date', formData.end_date);
    adData.append('category', formData.category);
    adData.append('city_area', formData.city_area);
    adData.append('user_id', user_id);
    adData.append('type', formData.type);

    if (formData.image) adData.append('image', formData.image);

    axios.post('http://localhost:5000/api/post-ad/create', adData)
      .then((res) => {
        setMes('Ad posted successfully!');
        toast.success('Ad posted successfully!');
        setTimeout(() => {
          handleClose();
          window.location.reload();
        }, 1000);
      })
      .catch((err) => {
        if (err.response?.status === 422 || err.response?.status === 400) {
          const errors = err.response.data.errors || [err.response.data.message];
          const messages = Array.isArray(errors) ? errors.map((e) => e.msg || e).join('\n') : errors;
          setFormErrorMessages(messages);
          toast.error(messages);
        } else {
          toast.error('Error: ' + (err.response?.data?.message || err.message));
        }
      })
      .finally(() => setLoading(false));
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Post Advertisement</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col>
              <Form.Group className="mb-3" controlId="formGridName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridPrice">
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  name="price"
                  placeholder="Enter Price"
                  value={formData.price}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridDescription">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  name="description"
                  placeholder="Enter Description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridFeatures">
                <Form.Label>Features</Form.Label>
                <Form.Control
                  type="text-area"
                  name="features"
                  placeholder="Enter Features"
                  value={formData.features}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridStartDate">
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3" controlId="formGridEndDate">
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridCategory">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Choose...</option>
                  {categories.map(cat => (
                    <option key={cat._id} value={cat.title}>{cat.title}</option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridCityArea">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="city_area"
                  placeholder="Enter Location"
                  value={formData.city_area}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridType">
                <Form.Label>Type</Form.Label>
                <Form.Select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="">Choose...</option>
                  <option value="sell">Sell</option>
                  <option value="rent">Rent</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3" controlId="formGridImage">
                <Form.Label>Upload Image</Form.Label>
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
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Posting...' : 'Post Advertisement'}
            </Button>
          </Modal.Footer>
        </Form>
        <ToastContainer />
      </Modal.Body>
    </Modal>
  );
}
