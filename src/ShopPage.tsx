import React from 'react';
import { Container, Row, Col, Card, Button, Nav, Navbar } from 'react-bootstrap';

const ShopPage = ({ onHomeClick, onAboutClick, onContactClick }: { onHomeClick: () => void; onAboutClick: () => void; onContactClick: () => void }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const products = [
    {
      id: 1,
      name: "Monstera Deliciosa",
      category: "Indoor Plants",
      price: "$45.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg",
      rating: 5
    },
    {
      id: 2,
      name: "Fiddle Leaf Fig",
      category: "Indoor Plants", 
      price: "$65.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg",
      rating: 5
    },
    {
      id: 3,
      name: "Snake Plant",
      category: "Indoor Plants",
      price: "$35.00", 
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04-400x434.jpg",
      rating: 5
    },
    {
      id: 4,
      name: "Pothos Golden",
      category: "Indoor Plants",
      price: "$25.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-05-400x434.jpg",
      rating: 5
    },
    {
      id: 5,
      name: "Rubber Plant",
      category: "Indoor Plants",
      price: "$55.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg",
      rating: 5
    },
    {
      id: 6,
      name: "Peace Lily",
      category: "Indoor Plants",
      price: "$40.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg",
      rating: 5
    }
  ];

  return (
    <div className="shop-page">
      {/* Navigation */}
      <Navbar variant="dark" className="shop-navbar">
        <Container>
          <Navbar.Brand href="#home" className="d-flex align-items-center text-white">
            <img 
              src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg" 
              alt="Urban Jungle Co." 
              className="header-logo"
            />
          </Navbar.Brand>
          
          <Nav className="ms-auto me-4">
            <Nav.Link onClick={onHomeClick} style={{ cursor: 'pointer' }} className="text-white">HOME</Nav.Link>
            <Nav.Link className="active text-white">SHOP</Nav.Link>
            <Nav.Link onClick={onAboutClick} style={{ cursor: 'pointer' }} className="text-white">ABOUT</Nav.Link>
            <Nav.Link onClick={onContactClick} style={{ cursor: 'pointer' }} className="text-white">CONTACT</Nav.Link>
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
        </Container>
      </Navbar>

      {/* Shop Hero Section */}
      <section className="shop-hero-section">
        <Container>
          <div className="text-center">
            <h1 className="shop-title">Shop</h1>
          </div>
        </Container>
      </section>

      {/* Products Section */}
      <section className="products-section py-5">
        <Container>
          <Row>
            {products.map((product) => (
              <Col lg={4} md={6} key={product.id} className="mb-4">
                <Card className="product-card">
                  <div className="product-image">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="img-fluid"
                    />
                    <div className="product-badge">
                      <span className="bag-icon">🛍️</span>
                    </div>
                  </div>
                  <Card.Body>
                    <div className="product-rating">
                      {'★'.repeat(product.rating)}
                    </div>
                    <Card.Title className="product-name">{product.name}</Card.Title>
                    <Card.Text className="product-category">{product.category}</Card.Text>
                    <Card.Text className="product-price">{product.price}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Shop Plant Hero Section */}
      <section className="shop-plant-hero-section py-5">
        <Container>
          <div className="text-center">
            <h2 className="shop-plant-hero-title">Ready to Find your Perfect Plant?</h2>
            <p className="shop-plant-hero-subtitle">Browse our online store or visit us in person to experience the beauty of nature.</p>
            <Button className="shop-plant-hero-btn">
              Shop Now
            </Button>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="shop-footer-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={4}>
              <div className="footer-logo">
                <img 
                  src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg" 
                  alt="Urban Jungle Co." 
                  className="footer-logo-img"
                />
              </div>
            </Col>
            <Col lg={4}>
              <Nav className="justify-content-center">
                <Nav.Link onClick={onHomeClick} className="footer-link" style={{ cursor: 'pointer' }}>
                  <span className="footer-link-icon" aria-hidden>🏠</span>
                  Home
                </Nav.Link>
                <Nav.Link className="footer-link active">
                  <span className="footer-link-icon" aria-hidden>🛍️</span>
                  Shop
                </Nav.Link>
                <Nav.Link href="#" className="footer-link">
                  <span className="footer-link-icon" aria-hidden>ℹ️</span>
                  About
                </Nav.Link>
                <Nav.Link href="#" className="footer-link">
                  <span className="footer-link-icon" aria-hidden>✉️</span>
                  Contact
                </Nav.Link>
              </Nav>
            </Col>
            <Col lg={4}>
              <div className="footer-social-icons">
                <div className="social-icon facebook-icon">f</div>
                <div className="social-icon instagram-icon">
                  <div className="instagram-square">
                    <div className="instagram-circle"></div>
                    <div className="instagram-dot"></div>
                  </div>
                </div>
                <div className="social-icon youtube-icon">
                  <div className="youtube-play"></div>
                </div>
                <div className="social-icon x-icon">𝕏</div>
              </div>
            </Col>
          </Row>
          <hr className="footer-divider" />
          <Row>
            <Col>
              <div className="text-center">
                <p className="footer-copyright">Copyright © 2025 Generic eCommerce</p>
              </div>
            </Col>
          </Row>
        </Container>
        <Button className="scroll-to-top-btn" onClick={scrollToTop}>
          ↑
        </Button>
      </footer>
    </div>
  );
};

export default ShopPage;
