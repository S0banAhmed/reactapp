import React, { useEffect, useState } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';  
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { fetchCategories } from './Api';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

function getImageSrc(image) {
    if (!image) return null;
    if (typeof image.image_blob === 'string' && image.image_blob.startsWith('data:')) {
        return image.image_blob;
    }
    if (image.image_blob && image.image_blob.data) {
        const uint8Array = new Uint8Array(image.image_blob.data);
        let binary = '';
        for (let i = 0; i < uint8Array.length; i++) {
            binary += String.fromCharCode(uint8Array[i]);
        }
        const base64Image = btoa(binary);
        const mimeType = image.image_blob_type || 'image/jpeg';
        return `data:${mimeType};base64,${base64Image}`;
    }
    if (image.url) {
        return image.url;
    }
    return null;
}

// const fetchPostsByCategory = async (categoryName) => {
//   const res = await axios.get(`http://localhost:5000/api/post-ad/category/${encodeURIComponent(categoryName)}`);
//   return res.data;
// };

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        fetchCategories().then((data) => {
            setCategories(data);
        });
    }, []);
    const handleCategoryClick = (cat) => {
        navigate(`/carCategories?category=${encodeURIComponent(cat.title)}`);
    };
    return(
        <>
        <h1 className="text-center text-success">Explore by Categories</h1>
        <Container>
            <Row>
                {categories.map((cat, idx) => {
                    const imgSrc = cat.image ? getImageSrc(cat.image) : null;
                    return (
                        <Col md={3} className="mb-3 mt-3" key={cat._id || idx}>
                            <Card style={{ cursor: 'pointer' }}>
                                <Card.Img
                                    variant="top"
                                    src={imgSrc || "/images/garments/c1.jpg"}
                                    style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                                />
                                <Card.Body>
                                    <Card.Title>{cat.title || 'No Name'}</Card.Title>
                                    <Button variant="primary" onClick={() => handleCategoryClick(cat)}>View</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    );
                })}
            </Row>
        </Container>
        </>
    )
}