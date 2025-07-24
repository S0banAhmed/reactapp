import React, { useEffect, useState } from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';

// Copy from CarDetails.jsx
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

export default function LatestPost() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:5000/api/post-ad/latest')
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const handlePostClick = (post) => {
        navigate('/carDetails', { state: { post } });
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    // Helper to chunk posts into rows of 2
    const chunkedPosts = [];
    for (let i = 0; i < posts.length; i += 2) {
        chunkedPosts.push(posts.slice(i, i + 2));
    }

    return(
        <>
        <h1 className="text-center text-success">LatestPost</h1>
        <Container>
            {chunkedPosts.map((row, rowIdx) => (
                <Row key={rowIdx}>
                    {row.map((post, idx) => (
                        <Col md={6} className="mb-3 mt-3" key={post._id || idx}>
                            <Card>
                              <Card.Img variant="top" src={getPostImageSrc(post)} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
                              <Card.Body>
                                <Card.Title>{post.title || post.name || "No Title"}</Card.Title>
                                <Card.Text>
                                  {post.description || "No description available."}
                                </Card.Text>
                                <Button variant="primary" onClick={() => handlePostClick(post)}>View more</Button>
                              </Card.Body>
                            </Card>
                            {console.log('Post:', post)}
                        </Col>
                    ))}
                </Row>
            ))}
        </Container>
        </>
    )
}