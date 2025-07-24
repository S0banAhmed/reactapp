import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';
import Modal from 'react-bootstrap/Modal';
import { useSelector } from 'react-redux';
import { updateAd, fetchCategories } from './Api'; // Assume this exists
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

export default function EditAdvertismentForm({ show, handleClose, ad }) {
    const { id: user_id } = useSelector((state) => state.auth);
    const [formData, setFormData] = useState({
        id:'',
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
    const [initialImage, setInitialImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [formErrorMessages, setFormErrorMessages] = useState('');
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        if (show && ad) {
            setFormData({
                id:ad._id,
                name: ad.name || '',
                price: ad.price || '',
                description: ad.description || '',
                features: ad.features || '',
                start_date: ad.start_date ? ad.start_date.split('T')[0] : '',
                end_date: ad.end_date ? ad.end_date.split('T')[0] : '',
                category: ad.category || '',
                city_area: ad.city_area || '',
                type: ad.type || '',
                image: null,
            });
            if (ad.image && ad.image.startsWith('data:')) {
                setInitialImage(ad.image);
            } else if (ad.images && ad.images.length > 0 && ad.images[0].image_blob && ad.images[0].image_blob.data) {
                const uint8Array = new Uint8Array(ad.images[0].image_blob.data);
                let binary = '';
                for (let i = 0; i < uint8Array.length; i++) {
                    binary += String.fromCharCode(uint8Array[i]);
                }
                const base64Image = btoa(binary);
                const imageUrl = `data:${ad.images[0].image_blob_type};base64,${base64Image}`;
                setInitialImage(imageUrl);
            } else if (ad.images && ad.images.length > 0 && ad.images[0].url) {
                setInitialImage(ad.images[0].url);
            } else {
                setInitialImage(null);
            }
        }
    }, [show, ad]);

    useEffect(() => {
        fetchCategories().then(data => {
            setCategories(data);
        });
    }, []);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'file' ? files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFormErrorMessages('');
        if (!ad || !ad._id) {
            setFormErrorMessages('Ad ID not found.');
            setLoading(false);
            return;
        }
        try {
            const dataToUpdate = {
                id:formData.id,
                name: formData.name,
                price: formData.price,
                description: formData.description,
                features: formData.features,
                start_date: formData.start_date,
                end_date: formData.end_date,
                category: formData.category,
                city_area: formData.city_area,
                type: formData.type,
                user_id: user_id,
                image: formData.image,
            };
            await updateAd(ad._id, dataToUpdate);
            toast.success('Advertisement updated successfully!');
            setTimeout(() => {
                handleClose();
                // window.location.reload();
            }, 1000);
        } catch (error) {
            setFormErrorMessages('Failed to update advertisement: ' + (error.message || error));
            toast.error('Failed to update advertisement: ' + (error.message || error));
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!ad || !ad._id) {
            toast.error('Ad ID not found.');
            return;
        }
        try {
            await axios.delete(`http://localhost:5000/api/post-ad/delete/${ad._id}`);
            toast.success('Advertisement deleted successfully!');
            setTimeout(() => {
                handleClose();
                window.location.reload();
            }, 1000);
        } catch (error) {
            toast.error('Failed to delete advertisement.');
        }
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Edit Post Advertisement</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Container>
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3" controlId="formGridName">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridPrice">
                                    <Form.Label>Price</Form.Label>
                                    <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridDescription">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control type="text" name="description" value={formData.description} onChange={handleChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridFeatures">
                                    <Form.Label>Features</Form.Label>
                                    <Form.Control type="text" name="features" value={formData.features} onChange={handleChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridStartDate">
                                    <Form.Label>Start Date</Form.Label>
                                    <Form.Control type="date" name="start_date" value={formData.start_date} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3" controlId="formGridEndDate">
                                    <Form.Label>End Date</Form.Label>
                                    <Form.Control type="date" name="end_date" value={formData.end_date} onChange={handleChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridCategory">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select name="category" value={formData.category} onChange={handleChange}>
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
                                    <Form.Select name="type" value={formData.type} onChange={handleChange}>
                                        <option value="">Choose...</option>
                                        <option value="sell">Sell</option>
                                        <option value="rent">Rent</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formGridImage">
                                    <Form.Label>Upload Image</Form.Label>
                                    <Form.Control type="file" name="image" accept="image/*" onChange={handleChange} />
                                    {initialImage && (
                                        <img src={initialImage} alt="Current Ad" style={{ width: '100px', height: '100px', objectFit: 'cover', marginTop: '10px' }} />
                                    )}
                                </Form.Group>
                            </Col>
                        </Row>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleClose} disabled={loading}>Close</Button>
                            <Button variant="danger" onClick={handleDelete} disabled={loading}>Delete</Button>
                            <Button variant="primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save changes'}</Button>
                        </Modal.Footer>
                    </Form>
                    <ToastContainer />
                </Container>
            </Modal.Body>
        </Modal>
    );
}