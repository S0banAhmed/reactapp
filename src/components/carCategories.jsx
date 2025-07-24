import React, { useEffect, useState } from 'react';
import '../App.css';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import axios from 'axios';
import { fetchCategories } from './Api';
import { useLocation, useNavigate } from 'react-router-dom';

function getPostImageSrc(post) {
    if (post.images && post.images.length > 0) {
        const img = post.images[0];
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
    return '/images/garments/c1.jpg';
}

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

export default function CarCategories() {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const query = useQuery();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCategories().then((data) => {
            setCategories(data);
            // If a category is specified in the query, select it
            const catTitle = query.get('category');
            let initialCat = null;
            if (catTitle) {
                initialCat = data.find(cat => cat.title === catTitle);
            }
            if (initialCat) {
                setSelectedCategory(initialCat);
                fetchPostsByCategory(catTitle);
            } else if (data.length > 0) {
                setSelectedCategory(data[0]);
                fetchPostsByCategory(data[0].title);
            }
        });
        // eslint-disable-next-line
    }, [window.location.search]);

    const fetchPostsByCategory = async (categoryName) => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:5000/api/post-ad/category/${encodeURIComponent(categoryName)}`);
            setPosts(res.data);
        } catch (error) {
            setPosts([]);
        }
        setLoading(false);
    };

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        fetchPostsByCategory(cat.title);
    };

    return (
        <Container style={{ background: '#f3fcf7', minHeight: '100vh', padding: 0 }}>
            <div>
                {/* Banner with overlayed heading */}
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "220px",
                        overflow: "hidden",
                    }}
                >
                    <img
                        src="/images/car/carousel new 2.jpeg"
                        alt="Banner"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            filter: "brightness(0.7)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "25%",
                            transform: "translate(-50%, -50%)",
                            height: "160px",
                            width: "500px",
                            border: "15px solid",
                            borderImage: "linear-gradient(to left, transparent 75% , green 25%) 1",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <span
                            style={{
                                color: "#fff",
                                fontWeight: "bold",
                                fontSize: "2.5rem",
                                margin: 0,
                                display: "block",
                                letterSpacing: "1px",
                            }}
                        >
                            Advertisment Category
                        </span>
                    </div>
                </div>
            </div>
            <br />
            <h2 className='text-center'>{selectedCategory ? selectedCategory.title : ''}</h2>
            <br />

            <Container style={{ maxWidth: 1400 }}>
                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : posts.length === 0 ? (
                    <div className="text-center">No posts found for this category.</div>
                ) : (
                    posts.map((post) => (
                        <Card
                            key={post._id}
                            style={{
                                marginBottom: 20,
                                border: '2px solid #00b386',
                                borderRadius: 12,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                                background: '#fff',
                            }}
                        >
                            <Row className="g-0 align-items-center">
                                <Col md={4}>
                                    <img
                                        src={getPostImageSrc(post)}
                                        alt={post.name}
                                        style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: '12px 0 0 12px' }}
                                    />
                                </Col>
                                <Col md={8}>
                                    <Card.Body>
                                        <Card.Title style={{ color: '#00b386', fontWeight: 'bold', fontSize: '1.4rem' }}>{post.name}</Card.Title>
                                        <Card.Text style={{ fontWeight: 500, color: '#222' }}>{post.description}</Card.Text>
                                        <Button variant="success" style={{ fontWeight: 'bold', borderRadius: 20 }} onClick={() => navigate('/CarDetails', { state: { post } })}>More Details</Button>
                                    </Card.Body>
                                </Col>
                            </Row>
                        </Card>
                    ))
                )}
            </Container>
        </Container>
    );
}
