import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCategories } from './Api';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Dropdown from 'react-bootstrap/Dropdown';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

export default function Search() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories().then(data => {
            setCategories(data || []);
        });
    }, []);

    return (
        <Container>
          <Navbar className=" bg-success bg-body-tertiary justify-content-between">
          <Form inline >
            <InputGroup>
              
              <Form.Control
                placeholder="Keyword"
                aria-label="Keyword"
                aria-describedby="basic-addon1"
              />
            </InputGroup>

            
          </Form>
          <Form inline>
            <Row>
              <Col xs="auto">
              <Dropdown as={ButtonGroup}>
                <Button variant="light">Select Categories &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Button>

                <Dropdown.Toggle split variant="light" id="dropdown-split-basic" />

                <Dropdown.Menu>
                  {categories.map(cat => (
                    <Dropdown.Item
                      key={cat._id}
                      as={Link}
                      to={`/carCategories?category=${encodeURIComponent(cat.title)}`}
                      style={{ color: '#00b386', fontWeight: 500 }}
                    >
                      {cat.title}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
              </Col>
            </Row>
          </Form>

          <Form inline>
            <Row>
              <Col xs="auto">
              <Dropdown as={ButtonGroup}>
                <Button variant="light">Select City Area &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Button>

                <Dropdown.Toggle split variant="light" id="dropdown-split-basic" />

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              </Col>
            </Row>
          </Form>

          <Form inline>
            <Row>
              <Col xs="auto">
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className=" mr-sm-2"
                />
              </Col>
              <Col xs="auto">
                <Button type="submit">Submit</Button>
              </Col>
            </Row>
          </Form>
          
          </Navbar>
        </Container>
      );
    }