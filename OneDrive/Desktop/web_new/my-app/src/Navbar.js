
import React from "react";
import { Navbar, Nav, NavDropdown, Container, Button } from "react-bootstrap";

export default function AppNavbar() {
  return (
    <div className="nav-wrap py-3">
      <Container>
        <div className="nav-pill shadow-sm">
          <Navbar expand="lg" bg="transparent" className="px-2">
            {/* Brand */}
            <Navbar.Brand href="#" className="fw-bold d-flex align-items-center gap-2">
              <i className="bi bi-mortarboard-fill text-primary"></i>
              <span>OnlineEdu</span>
            </Navbar.Brand>

            {/* Toggler */}
            <Navbar.Toggle aria-controls="main-nav" className="border-0" />

            {/* Collapsible area */}
            <Navbar.Collapse id="main-nav">
              {/* Left links */}
              <Nav className="me-auto align-items-lg-center gap-lg-2">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>

                <NavDropdown
                  title={
                    <span className="d-inline-flex align-items-center gap-1">
                      <i className="bi bi-lightning-charge-fill"></i> AI
                    </span>
                  }
                  id="dd-ai"
                >
                  <NavDropdown.Item href="#ai/assistant">AI Assistant</NavDropdown.Item>
                  <NavDropdown.Item href="#ai/rag">RAG Search</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Resources" id="dd-resources">
                  <NavDropdown.Item href="#docs">Docs</NavDropdown.Item>
                  <NavDropdown.Item href="#blog">Blog</NavDropdown.Item>
                  <NavDropdown.Item href="#faq">FAQ</NavDropdown.Item>
                </NavDropdown>

                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>

              {/* Right actions */}
              <Nav className="ms-auto align-items-center gap-2">
                <Button href="#login" variant="light" className="rounded-pill px-3 border">
                  Login
                </Button>
                <Button href="#signup" variant="dark" className="rounded-pill px-3">
                  Sign Up
                </Button>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </div>
      </Container>
    </div>
  );
}
