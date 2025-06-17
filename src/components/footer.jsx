import { Container, Row, Col } from 'react-bootstrap';


export default function Footer(){
    return(
        <>
        <Container>
        <footer className="bg-dark text-light p-4">
          <Row>
            <Col md={3}>
            <h3>Company</h3>
            <br />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam sit mollitia minima quod porro exercitationem ullam numquam nemo est, quisquam, quos laborum facere optio dolorem, ab dicta fuga error consequatur?</p>
            </Col>
            <Col md={3}>
            <h3>Quick Links</h3>
            <br />
            <ul>
                <a className='text-decoration-none , text-light' href="/">Home</a><br />
                <a className='text-decoration-none , text-light' href="/">About</a><br />
                <a className='text-decoration-none , text-light' href="/">Contact</a><br />
            </ul>
            </Col>
            <Col md={3}>
            <h3>Contact Us</h3>
            <br />
            
            </Col>
            <Col md={3}>
            <h3>Newsletter</h3>
            <br />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam sit mollitia minima quod porro exercitationem ullam numquam nemo est, quisquam, quos laborum facere optio dolorem, ab dicta fuga error consequatur?</p>
            </Col>
          </Row>
            </footer>    
        </Container>
 
        </>
    )
}