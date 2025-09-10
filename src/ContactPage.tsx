import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Navbar, Nav } from 'react-bootstrap';

const ContactPage: React.FC<{ onHomeClick: () => void; onShopClick: () => void; onAboutClick: () => void }> = ({ 
  onHomeClick, 
  onShopClick, 
  onAboutClick 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the form data to your backend
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="contact-page">
      {/* Navigation */}
      <Navbar expand="lg" className="contact-navbar">
        <Container>
          <Navbar.Brand href="#" className="text-white fw-bold fs-4 d-flex align-items-center">
            <img 
              src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg" 
              alt="Urban Jungle Co." 
              className="header-logo"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto me-4">
              <Nav.Link onClick={onHomeClick} className="text-white">HOME</Nav.Link>
              <Nav.Link onClick={onShopClick} className="text-white">SHOP</Nav.Link>
              <Nav.Link onClick={onAboutClick} className="text-white">ABOUT</Nav.Link>
              <Nav.Link className="text-white active">CONTACT</Nav.Link>
            </Nav>
            <div className="d-flex align-items-center">
              <div className="me-3 social-icon facebook-icon">f</div>
              <div className="me-3 social-icon instagram-icon">
                <div className="instagram-square">
                  <div className="instagram-circle"></div>
                  <div className="instagram-dot"></div>
                </div>
              </div>
              <div className="me-3 social-icon youtube-icon">
                <div className="youtube-rectangle">
                  <div className="youtube-triangle"></div>
                </div>
              </div>
              <div className="me-3 social-icon x-icon">𝕏</div>
              <div className="shopping-bag-icon">
                🛍️
                <span className="cart-count">0</span>
              </div>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section 
        className="contact-hero position-relative d-flex align-items-center justify-content-center"
        style={{
          minHeight: '80vh',
          backgroundImage: 'linear-gradient(to right, rgba(0, 18, 25, 0.6), rgba(0, 18, 25, 0.6)), url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/contact-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <Container className="text-center">
          <h1 className="display-2 fw-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)' }}>
            Contact Us
          </h1>
          <p className="lead text-white-50" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Let's Connect
          </p>
        </Container>
      </section>

      {/* Contact Content */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <Container>
          <Row className="align-items-start">
            {/* Contact Information - Left Side */}
            <Col lg={6} className="mb-5 mb-lg-0">
              <div className="pe-lg-4">
                <h2 className="fw-bold text-dark mb-5" style={{ 
                  fontSize: '2.5rem', 
                  lineHeight: '1.2',
                  color: '#1a1a1a'
                }}>
                  Send us Message
                </h2>
                
                {/* Contact Items */}
                <div className="contact-item d-flex align-items-center mb-4">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '50px', 
                      height: '50px', 
                      backgroundColor: 'var(--primary-color)',
                      color: '#000000'
                    }}
                  >
                    📞
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-dark" style={{ fontSize: '1rem' }}>Phone</h6>
                    <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>555-1234-678</p>
                  </div>
                </div>

                <div className="contact-item d-flex align-items-center mb-4">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '50px', 
                      height: '50px', 
                      backgroundColor: 'var(--primary-color)',
                      color: '#000000'
                    }}
                  >
                    ✉️
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-dark" style={{ fontSize: '1rem' }}>Email</h6>
                    <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>mail@example.com</p>
                  </div>
                </div>

                <div className="contact-item d-flex align-items-center mb-4">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '50px', 
                      height: '50px', 
                      backgroundColor: 'var(--primary-color)',
                      color: '#000000'
                    }}
                  >
                    📍
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-dark" style={{ fontSize: '1rem' }}>Address</h6>
                    <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
                  </div>
                </div>
              </div>
            </Col>

            {/* Contact Form - Right Side */}
            <Col lg={6}>
              <div className="contact-form">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-medium text-dark mb-2" style={{ fontSize: '0.95rem' }}>
                      Name *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-control-custom"
                      placeholder=""
                      style={{
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '16px',
                        backgroundColor: '#fafafa'
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-medium text-dark mb-2" style={{ fontSize: '0.95rem' }}>
                      Email *
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-control-custom"
                      placeholder=""
                      style={{
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '16px',
                        backgroundColor: '#fafafa'
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-medium text-dark mb-2" style={{ fontSize: '0.95rem' }}>
                      Phone *
                    </Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="form-control-custom"
                      placeholder=""
                      style={{
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '16px',
                        backgroundColor: '#fafafa'
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-medium text-dark mb-2" style={{ fontSize: '0.95rem' }}>
                      Message
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-control-custom"
                      placeholder=""
                      style={{
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '16px',
                        backgroundColor: '#fafafa',
                        resize: 'vertical'
                      }}
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    className="btn fw-bold text-white border-0"
                    style={{
                      backgroundColor: 'var(--primary-color)',
                      padding: '12px 30px',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--secondary-color)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--primary-color)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Submit
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Social Media Section */}
      <section 
        className="py-5 text-center"
        style={{ backgroundColor: '#F0F4C3' }}
      >
        <Container>
          <h3 className="fw-bold text-dark mb-4" style={{ 
            fontSize: '1.5rem',
            color: '#1a1a1a'
          }}>
            Follow us @Urban Jungle Co.
          </h3>
          
          <div className="d-flex justify-content-center gap-4">
            {/* Facebook */}
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-center text-decoration-none social-icon-link"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#000000',
                borderRadius: '50%',
                color: 'white',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>f</span>
            </a>

            {/* YouTube */}
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-center text-decoration-none social-icon-link"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#000000',
                borderRadius: '8px',
                color: 'white',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>▶</span>
            </a>

            {/* Pinterest */}
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-center text-decoration-none social-icon-link"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#000000',
                borderRadius: '50%',
                color: 'white',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>P</span>
            </a>

            {/* X (Twitter) - Outline style */}
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-center text-decoration-none social-icon-link"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: 'transparent',
                border: '2px solid #000000',
                borderRadius: '50%',
                color: '#000000',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = '#000000';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>𝕏</span>
            </a>

            {/* Instagram - Outline style */}
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-center text-decoration-none social-icon-link"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: 'transparent',
                border: '2px solid #000000',
                borderRadius: '12px',
                color: '#000000',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = 'white';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = '#000000';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>📷</span>
            </a>
          </div>
        </Container>
      </section>

      {/* Ready to Find your Perfect Plant Section */}
      <section 
        className="py-5 text-center position-relative"
        style={{ 
          backgroundImage: 'url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/footer-bg.jpg)',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          minHeight: '60vh'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to right, rgba(0, 18, 25, 0.6), rgba(0, 18, 25, 0.6))',
            zIndex: 1
          }}
        />
        
        <Container style={{ position: 'relative', zIndex: 2 }}>
          <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
            <h2 
              className="text-white fw-bold mb-4"
              style={{
                fontSize: '3.5rem',
                lineHeight: '1.1',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
              }}
            >
              Ready to Find your Perfect Plant?
            </h2>
            
            <p 
              className="text-white mb-4"
              style={{
                fontSize: '1.25rem',
                maxWidth: '600px',
                lineHeight: '1.6',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
                opacity: 0.9
              }}
            >
              Browse our online store or visit us in person to experience the beauty of nature.
            </p>
            
            <button
              className="btn btn-lg fw-bold text-white border-0"
              style={{
                backgroundColor: 'var(--primary-color)',
                padding: '15px 40px',
                borderRadius: '50px',
                fontSize: '1.1rem',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                boxShadow: '0 6px 20px rgba(136, 173, 53, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--secondary-color)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(136, 173, 53, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--primary-color)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(136, 173, 53, 0.3)';
              }}
            >
              Shop Now
            </button>
          </div>
        </Container>
      </section>

      {/* Footer Section */}
      <footer className="shop-footer-section">
        <Container>
          <Row className="align-items-center">
            <Col md={4} className="text-center text-md-start mb-4 mb-md-0">
              <div className="footer-logo">
                <img 
                  src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg" 
                  alt="Urban Jungle Co." 
                  className="footer-logo-img"
                />
              </div>
            </Col>
            
            <Col md={4} className="text-center mb-4 mb-md-0">
              <Nav className="justify-content-center">
                <Nav.Link onClick={onHomeClick} className="footer-link">
                  <span className="footer-link-icon">🏠</span>Home
                </Nav.Link>
                <Nav.Link onClick={onShopClick} className="footer-link">
                  <span className="footer-link-icon">🛍️</span>Shop
                </Nav.Link>
                <Nav.Link onClick={onAboutClick} className="footer-link">
                  <span className="footer-link-icon">ℹ️</span>About
                </Nav.Link>
                <Nav.Link className="footer-link active">
                  <span className="footer-link-icon">✉️</span>Contact
                </Nav.Link>
              </Nav>
            </Col>
            
            <Col md={4} className="text-center text-md-end">
              <div className="social-icons">
                <a href="#" className="social-icon facebook-icon" title="Facebook">f</a>
                <a href="#" className="social-icon instagram-icon" title="Instagram">📷</a>
                <a href="#" className="social-icon youtube-icon" title="YouTube">▶</a>
                <a href="#" className="social-icon x-icon" title="X">𝕏</a>
              </div>
            </Col>
          </Row>
          
          <div className="footer-divider"></div>
          
          <Row className="align-items-center">
            <Col className="text-center">
              <p className="footer-copyright">
                Copyright © 2025 Generic eCommerce
              </p>
            </Col>
          </Row>
          
          <div className="text-center mt-3">
            <button 
              className="scroll-to-top-btn"
              onClick={scrollToTop}
              title="Scroll to top"
            >
              ↑
            </button>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default ContactPage;
