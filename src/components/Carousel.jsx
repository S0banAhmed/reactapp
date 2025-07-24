import React, { useEffect, useState } from "react";
import Container from 'react-bootstrap/Container';
import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';
import axios from 'axios';

// Helper function to get image src (base64 or url)
function getSlideImageSrc(slide) {
    if (slide.images && slide.images.length > 0) {
        const img = slide.images[0];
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
    // fallback if no image
    return '/images/car/carousel new 2.jpeg';
}

export default function CarouselComponent() {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:5000/api/carousel/getAll')
            .then(res => {
                setSlides(res.data);
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load carousel data');
                setLoading(false);
            });
    }, []);

    if (loading) return <Container><p>Loading...</p></Container>;
    if (error) return <Container><p>{error}</p></Container>;

    return (
        <Container>
            <Carousel>
                {slides
                    .filter(slide => slide.images && slide.images.length > 0 && (
                        (slide.images[0].image_blob && slide.images[0].image_blob.data) || slide.images[0].url
                    ))
                    .map((slide, idx) => (
                        <Carousel.Item key={idx}>
                            <Image
                                src={getSlideImageSrc(slide)}
                                alt={slide.title || `Slide ${idx+1}`}
                                className="img-fluid w-100"
                                style={{ height: '700px', width: '100%', objectFit: 'contain', imageRendering: 'auto' }}
                            />
                            <Carousel.Caption>
                                {slide.title && <h3>{slide.title}</h3>}
                                {slide.sub_title && <p>{slide.sub_title}</p>}
                            </Carousel.Caption>
                        </Carousel.Item>
                    ))}
            </Carousel>
        </Container>
    );
}