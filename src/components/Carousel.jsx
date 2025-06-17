import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';

export default function CarouselComponent() {
    return (
        <Container>
            <Carousel>
          <Carousel.Item>
                <Image src="/images/qa/qa1.jpg" alt="First slide" className="img-fluid w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
            <Carousel.Caption>
              <h3>First slide label</h3>
              <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
                <Image src="/images/qa/qa2.jpeg" alt="Second slide" className="img-fluid w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
            <Carousel.Caption>
              <h3>Second slide label</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
                <Image src="/images/qa/qa3.jpeg" alt="Third slide" className="img-fluid w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
            <Carousel.Caption>
              <h3>Third slide label</h3>
              <p>
                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
            </Carousel>
        </Container>
      );
    
}