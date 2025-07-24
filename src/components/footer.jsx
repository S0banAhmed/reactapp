import { Container, Row, Col } from 'react-bootstrap';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Footer() {
  return (
      <Container  className="bg-dark text-light pt-5 pb-2" style={{ fontSize: '1rem' }}>
        <footer>
        <Row>
          {/* Company */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Company</h5>
            <p className="mt-3" style={{ fontSize: '0.95rem' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae elit libero, a pharetra augue. Cras justo odio, dapibus ac facilisis in, egestas eget quam.
            </p>
          </Col>
          {/* Quick Links */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled mt-3">
              <li><a className="text-decoration-none text-light" href="/AboutUs">&#8250; About Us</a></li>
              <li><a className="text-decoration-none text-light" href="/ContactUs">&#8250; Contact Us</a></li>
              <li><a className="text-decoration-none text-light" href="/privacy">&#8250; Privacy Policy</a></li>
              <li><a className="text-decoration-none text-light" href="/terms">&#8250; Terms &amp; Condition</a></li>
            </ul>
          </Col>
          {/* Contact */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Contact</h5>
            <ul className="list-unstyled mt-3" style={{ fontSize: '0.95rem' }}>
              <li className="mb-2"><i className="fas fa-map-marker-alt me-2" /> Ferozepur Road, Gulberg III, Lahore</li>
              <li className="mb-2"><i className="fas fa-phone me-2" /> 0300 1 387 387</li>
              <li className="mb-2"><i className="fas fa-envelope me-2" /> evs@gmail.com</li>
            </ul>
            <div className="mt-3">
              <a href="#" className="btn btn-outline-light btn-sm me-2"><i className="fab fa-twitter" /></a>
              <a href="#" className="btn btn-outline-light btn-sm me-2"><i className="fab fa-facebook-f" /></a>
              <a href="#" className="btn btn-outline-light btn-sm me-2"><i className="fab fa-youtube" /></a>
              <a href="#" className="btn btn-outline-light btn-sm"><i className="fab fa-linkedin-in" /></a>
            </div>
          </Col>
          {/* Newsletter */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Newsletter</h5>
            <p className="mt-3" style={{ fontSize: '0.95rem' }}>
              Subscribe to our newsletter for the latest updates and news.
            </p>
            <form className="d-flex">
              <input type="email" className="form-control me-2" placeholder="Your email" />
              <button type="submit" className="btn btn-success">SignUp</button>
            </form>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <Row className="align-items-center">
          <Col md={6} className="text-start">
            <span>&copy; <span className="fw-bold text-light">PakClassified</span>, All Right Reserved. Designed By <a href="#" className="text-decoration-underline text-light">Team EVS</a></span>
          </Col>
          <Col md={6} className="text-end">
            <a href="/" className="text-light text-decoration-none me-3">Home</a>
            <a href="/cookies" className="text-light text-decoration-none me-3">Cookies</a>
            <a href="/help" className="text-light text-decoration-none me-3">Help</a>
            <a href="/faqs" className="text-light text-decoration-none">FAQs</a>
          </Col>
        </Row>
      </footer>
    </Container>
  );
}