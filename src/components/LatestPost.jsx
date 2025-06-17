import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

export default function LatestPost() {
    return(
        <>
        <h1 className="text-center text-success">LatestPost</h1>
        <Container>
            <Row>
                <Col md={6}  className="mb-3 , mt-3">
                    <Card>
                      <Card.Img variant="top" src="/images/products/car.png" />
                      <Card.Body>
                        <Card.Title>Card Title</Card.Title>
                        <Card.Text>
                          Some quick example text to build on the card title and make up the
                          bulk of the card's content.
                        </Card.Text>
                        <Button variant="primary">Go somewhere</Button>
                      </Card.Body>
                    </Card>
                </Col>
                <Col md={6} className="mb-3 , mt-3">
                    <Card>
                      <Card.Img variant="top" src="/images/products/mobile.png" />
                      <Card.Body>
                        <Card.Title>Card Title</Card.Title>
                        <Card.Text>
                          Some quick example text to build on the card title and make up the
                          bulk of the card's content.
                        </Card.Text>
                        <Button variant="primary">Go somewhere</Button>
                      </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row>
                <Col md={6} className="mb-3 , mt-3">
                    <Card>
                      <Card.Img variant="top" src="/images/products/laptop.png" />
                      <Card.Body>
                        <Card.Title>Card Title</Card.Title>
                        <Card.Text>
                          Some quick example text to build on the card title and make up the
                          bulk of the card's content.
                        </Card.Text>
                        <Button variant="primary">Go somewhere</Button>
                      </Card.Body>
                    </Card>
                </Col>
                <Col md={6} className="mb-3 , mt-3">
                    <Card>
                      <Card.Img variant="top" src="/images/products/car.png" />
                      <Card.Body>
                        <Card.Title>Card Title</Card.Title>
                        <Card.Text>
                          Some quick example text to build on the card title and make up the
                          bulk of the card's content.
                        </Card.Text>
                        <Button variant="primary">Go somewhere</Button>
                      </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
        </>
    )
}