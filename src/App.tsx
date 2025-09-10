import React, { useState } from 'react'
import { Container, Navbar, Nav, Button, Modal, Row, Col } from 'react-bootstrap'
import './App.css'
import ShopPage from './ShopPage'
import AboutPage from './AboutPage'
import ContactPage from './ContactPage'

function App() {
  const [showCustomize, setShowCustomize] = useState(false)
  const [selectedFont, setSelectedFont] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [currentPage, setCurrentPage] = useState('home')

  const fonts = [
    'Arial, sans-serif',
    'Georgia, serif', 
    'Times New Roman, serif',
    'Helvetica, sans-serif',
    'Verdana, sans-serif',
    'Courier New, monospace',
    'Impact, sans-serif',
    'Comic Sans MS, cursive',
    'Trebuchet MS, sans-serif'
  ]

  const colorThemes = [
    { primary: '#8BC34A', secondary: '#4CAF50' }, // Green
    { primary: '#2196F3', secondary: '#1976D2' }, // Blue  
    { primary: '#4CAF50', secondary: '#388E3C' }, // Green variant
    { primary: '#F44336', secondary: '#D32F2F' }, // Red
    { primary: '#E91E63', secondary: '#C2185B' }, // Pink
    { primary: '#FF5722', secondary: '#E64A19' }, // Orange
    { primary: '#673AB7', secondary: '#512DA8' }, // Purple
    { primary: '#FF9800', secondary: '#F57C00' }, // Amber
    { primary: '#009688', secondary: '#00796B' }, // Teal
    { primary: '#795548', secondary: '#5D4037' }, // Brown
    { primary: '#00BCD4', secondary: '#0097A7' }  // Cyan
  ]

  const resetCustomization = () => {
    setSelectedFont(0)
    setSelectedColor(0)
  }

  const handleShopClick = () => {
    setCurrentPage('shop')
  }

  const handleHomeClick = () => {
    setCurrentPage('home')
  }

  const handleAboutClick = () => {
    setCurrentPage('about')
  }

  const handleContactClick = () => {
    setCurrentPage('contact')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Apply global styles based on selected font and color
  React.useEffect(() => {
    // Apply font to entire document
    document.documentElement.style.setProperty('--selected-font', fonts[selectedFont])
    document.body.style.fontFamily = fonts[selectedFont]
    
    // Apply colors globally
    document.documentElement.style.setProperty('--primary-color', colorThemes[selectedColor].primary)
    document.documentElement.style.setProperty('--secondary-color', colorThemes[selectedColor].secondary)
  }, [selectedFont, selectedColor])

  if (currentPage === 'shop') {
    return <ShopPage onHomeClick={handleHomeClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} />
  }
  if (currentPage === 'about') {
    return <AboutPage onHomeClick={handleHomeClick} onShopClick={handleShopClick} onContactClick={handleContactClick} />
  }

  if (currentPage === 'contact') {
    return <ContactPage onHomeClick={handleHomeClick} onShopClick={handleShopClick} onAboutClick={handleAboutClick} />
  }

  return (
    <div className="app">
      {/* Navigation */}
      <Navbar variant="dark" fixed="top" className="px-4 transparent-navbar">
        <Navbar.Brand href="#home" className="d-flex align-items-center">
          <img 
            src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg" 
            alt="Urban Jungle Co." 
            className="header-logo"
          />
        </Navbar.Brand>
        
        <Nav className="ms-auto me-4">
          <Nav.Link onClick={handleHomeClick} style={{ cursor: 'pointer' }} className="text-white">HOME</Nav.Link>
          <Nav.Link onClick={handleShopClick} style={{ cursor: 'pointer' }} className="text-white">SHOP</Nav.Link>
          <Nav.Link onClick={handleAboutClick} style={{ cursor: 'pointer' }} className="text-white">ABOUT</Nav.Link>
          <Nav.Link onClick={handleContactClick} style={{ cursor: 'pointer' }} className="text-white">CONTACT</Nav.Link>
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
            <div className="youtube-play"></div>
          </div>
          <div className="me-3 social-icon x-icon">𝕏</div>
          <div className="me-3 social-icon shopping-icon">
            <div className="shopping-bag">
              <div className="bag-handle"></div>
            </div>
            <span className="cart-count">0</span>
          </div>
        </div>
      </Navbar>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay">
          <Container className="hero-content">
            <div className="text-center text-white">
              <p className="pre-headline mb-3">WELCOME TO URBAN JUNGLE CO.</p>
              <h1 className="main-headline mb-4">
                Discover the Beauty of<br />
                Nature at Your Fingertips
              </h1>
              <Button 
                variant="success" 
                size="lg" 
                className="shop-now-btn"
                onClick={handleShopClick}
                style={{ 
                  backgroundColor: colorThemes[selectedColor].primary,
                  borderColor: colorThemes[selectedColor].primary,
                  fontFamily: fonts[selectedFont]
                }}
              >
                Shop Now
              </Button>
            </div>
          </Container>
        </div>
      </div>

      {/* Features Section */}
      <section className="features-section">
        <Container>
          <Row className="g-4">
            <Col md={3} sm={6}>
              <div className="feature-item text-center">
                <div className="feature-icon">
                  <div className="credit-card-icon"></div>
                </div>
                <h5 className="feature-title">Secure Payment</h5>
                <p className="feature-subtitle">Elementum feugiat diam</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="feature-item text-center">
                <div className="feature-icon">
                  <div className="truck-icon">
                    <div className="truck-cab"></div>
                    <div className="truck-body"></div>
                    <div className="truck-wheel-front"></div>
                    <div className="truck-wheel-rear"></div>
                  </div>
                </div>
                <h5 className="feature-title">Free Shipping</h5>
                <p className="feature-subtitle">For $50 order</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="feature-item text-center">
                <div className="feature-icon">
                  <div className="package-icon">
                    <div className="package-right"></div>
                  </div>
                </div>
                <h5 className="feature-title">Delivered with Care</h5>
                <p className="feature-subtitle">Lacinia pellentesque leo</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="feature-item text-center">
                <div className="feature-icon">
                  <div className="heart-icon"></div>
                </div>
                <h5 className="feature-title">Excellent Service</h5>
                <p className="feature-subtitle">Blandit gravida viverra</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Trending Products Section */}
      <section className="trending-products-section">
        <Container>
          <h2 className="section-title text-center mb-5">Trending Products</h2>
          <Row className="g-4">
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg" 
                    alt="Starlight Succulent" 
                    className="img-fluid"
                  />
                  <div className="product-badge">
                    <span className="bag-icon">🛍️</span>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-rating mb-2">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>
                  <h5 className="product-name">Starlight Succulent</h5>
                  <p className="product-category">Indoor Plants</p>
                  <p className="product-price">$95.00</p>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg" 
                    alt="Silver Mist" 
                    className="img-fluid"
                  />
                  <div className="product-badge">
                    <span className="bag-icon">🛍️</span>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-rating mb-2">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>
                  <h5 className="product-name">Silver Mist</h5>
                  <p className="product-category">Indoor Plants</p>
                  <p className="product-price">$92.00</p>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04-400x434.jpg" 
                    alt="Golden Glow" 
                    className="img-fluid"
                  />
                  <div className="product-badge">
                    <span className="bag-icon">🛍️</span>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-rating mb-2">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>
                  <h5 className="product-name">Golden Glow</h5>
                  <p className="product-category">Indoor Plants</p>
                  <p className="product-price">$85.00</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Flash Sale Banner Section */}
      <section className="flash-sale-section">
        <Container fluid className="px-0">
          <div className="flash-sale-banner">
            <div className="banner-content">
              <h2 className="banner-title">Flash Sale: Up to 50% Off On Select Items!</h2>
              <p className="banner-description">
                Don't miss out on our flash sale event! For a limited time, enjoy up to 50% off on a selection of our best-selling products.
              </p>
              <Button 
                variant="outline-light" 
                size="lg" 
                className="banner-cta-btn"
                onClick={handleShopClick}
                style={{ 
                  backgroundColor: colorThemes[selectedColor].primary,
                  borderColor: 'white',
                  color: 'white',
                  fontFamily: fonts[selectedFont]
                }}
              >
                Shop Now
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Categories Section */}
      <section className="categories-section">
        <Container>
          <h2 className="section-title text-center mb-5">Our Categories</h2>
          <Row className="g-4">
            <Col lg={3} md={6}>
              <div className="category-card text-center">
                <div className="category-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/house-plant.jpg" 
                    alt="Houseplants" 
                    className="img-fluid"
                  />
                </div>
                <h5 className="category-name">Houseplants</h5>
              </div>
            </Col>
            <Col lg={3} md={6}>
              <div className="category-card text-center">
                <div className="category-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/outdoor-plant.jpg" 
                    alt="Outdoor Plants" 
                    className="img-fluid"
                  />
                </div>
                <h5 className="category-name">Outdoor Plants</h5>
              </div>
            </Col>
            <Col lg={3} md={6}>
              <div className="category-card text-center">
                <div className="category-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/succulents.jpg" 
                    alt="Succulents" 
                    className="img-fluid"
                  />
                </div>
                <h5 className="category-name">Succulents</h5>
              </div>
            </Col>
            <Col lg={3} md={6}>
              <div className="category-card text-center">
                <div className="category-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/dessert-bloom.jpg" 
                    alt="Desert Bloom" 
                    className="img-fluid"
                  />
                </div>
                <h5 className="category-name">Desert Bloom</h5>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="bg-green-50 py-20">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="text-center">
                <img 
                  src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/stats-count.jpg" 
                  alt="Plants Collection" 
                  className="img-fluid rounded-xl shadow-lg"
                />
              </div>
            </Col>
            <Col lg={6}>
              <div className="pl-10">
                <h2 className="text-3xl font-medium text-gray-800 mb-6 leading-tight">
                  Your Premier<br />
                  Destination for All<br />
                  Green.
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 font-light">
                  At Urban Jungle Co., we believe in the transformative power of plants. Whether you're a seasoned gardener or just starting your green journey, our curated selection of plants will inspire and enrich your living space.
                </p>
                <div className="w-full h-px bg-gray-300 mb-6"></div>
                <div className="flex gap-16">
                  <div>
                    <div className="text-4xl font-bold text-gray-800 mb-1 leading-none">98%</div>
                    <div className="text-sm text-gray-800 font-normal">Customer Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-gray-800 mb-1 leading-none">103K</div>
                    <div className="text-sm text-gray-800 font-normal">Plants Sold</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Popular Products Section */}
      <section className="popular-products-section py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">Popular Products</h2>
          </div>
          <Row>
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-05-400x434.jpg" 
                    alt="Desert Bloom" 
                    className="img-fluid"
                  />
                </div>
                <div className="product-rating">
                  <span>★★★★★</span>
                </div>
                <h5 className="product-name">Desert Bloom</h5>
                <p className="product-category">Indoor Plants</p>
                <p className="product-price">$70.00</p>
                <div className="product-badge">
                  <span className="bag-icon">🛍️</span>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04-400x434.jpg" 
                    alt="Golden Glow" 
                    className="img-fluid"
                  />
                </div>
                <div className="product-rating">
                  <span>★★★★★</span>
                </div>
                <h5 className="product-name">Golden Glow</h5>
                <p className="product-category">Indoor Plants</p>
                <p className="product-price">$85.00</p>
                <div className="product-badge">
                  <span className="bag-icon">🛍️</span>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="product-card">
                <div className="product-image">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg" 
                    alt="Silver Mist" 
                    className="img-fluid"
                  />
                </div>
                <div className="product-rating">
                  <span>★★★★★</span>
                </div>
                <h5 className="product-name">Silver Mist</h5>
                <p className="product-category">Indoor Plants</p>
                <p className="product-price">$92.00</p>
                <div className="product-badge">
                  <span className="bag-icon">🛍️</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5">
        <Container>
          <div className="mb-5">
            <h2 className="testimonials-title">What Our Customers Say</h2>
            <p className="testimonials-subtitle">Discover the reasons why people loves us and become your go-to partner.</p>
          </div>
          <Row>
            <Col lg={6}>
              <div className="testimonial-card testimonial-card-large">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">
                  I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.
                </p>
                <div className="client-info">
                  <img 
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/team-01.jpg" 
                    alt="Client" 
                    className="client-image"
                  />
                  <span className="client-name">Your Client</span>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="testimonials-right">
                <div className="testimonial-card testimonial-card-small mb-4">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">
                    I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.
                  </p>
                  <div className="client-info">
                    <img 
                      src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/team-02.jpg" 
                      alt="Client" 
                      className="client-image"
                    />
                    <span className="client-name">Your Client</span>
                  </div>
                </div>
                <div className="testimonial-card testimonial-card-small">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">
                    Their team exceeded our expectations. Their creative approach and attention to detail brought our vision to life. Highly recommended!
                  </p>
                  <div className="client-info">
                    <img 
                      src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/team-03.jpg" 
                      alt="Client" 
                      className="client-image"
                    />
                    <span className="client-name">Your Client</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Plant Hero Section */}
      <section className="plant-hero-section py-5">
        <Container>
          <div className="text-center">
            <h2 className="plant-hero-title">Ready to Find your Perfect Plant?</h2>
            <p className="plant-hero-subtitle">Browse our online store or visit us in person to experience the beauty of nature.</p>
            <Button className="plant-hero-btn" onClick={handleShopClick}>
              Shop Now
            </Button>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="footer-section py-5">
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
              <div className="footer-nav text-center">
                <Nav className="justify-content-center">
                  <Nav.Link href="#" className="footer-link active">Home</Nav.Link>
                  <Nav.Link href="#" className="footer-link">Shop</Nav.Link>
                  <Nav.Link href="#" className="footer-link">About</Nav.Link>
                  <Nav.Link onClick={handleContactClick} className="footer-link" style={{ cursor: 'pointer' }}>Contact</Nav.Link>
                </Nav>
              </div>
            </Col>
            <Col lg={4}>
              <div className="footer-social text-end">
                <div className="social-icons">
                  <div className="social-icon facebook-icon"></div>
                  <div className="social-icon instagram-icon"></div>
                  <div className="social-icon youtube-icon"></div>
                  <div className="social-icon x-icon"></div>
                </div>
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

      {/* Customize Button */}
      <Button 
        variant="dark" 
        className="customize-btn"
        onClick={() => setShowCustomize(true)}
      >
        <span className="me-2">🎨</span>
        Customize
      </Button>

      {/* Customize Modal */}
      <Modal 
        show={showCustomize} 
        onHide={() => setShowCustomize(false)}
        size="lg"
        centered
        className="customize-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Generic eCommerce</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-4">Use the template as-is or try different colors and fonts from the options below.</p>
          
          {/* Font Selection */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Try Other Fonts</h5>
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={resetCustomization}
              >
                ↻
              </Button>
            </div>
            <Row className="g-2">
              {fonts.map((font, index) => (
                <Col key={index} xs={4} md={3}>
                  <Button
                    variant={selectedFont === index ? "primary" : "outline-secondary"}
                    className="font-btn w-100"
                    onClick={() => setSelectedFont(index)}
                    style={{ 
                      fontFamily: font,
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}
                  >
                    <div className="d-flex flex-column align-items-center">
                      <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>Aa</div>
                      <div style={{ fontSize: '0.7rem', marginTop: '2px' }}>
                        {font.split(',')[0]}
                      </div>
                    </div>
                  </Button>
                </Col>
              ))}
            </Row>
          </div>

          {/* Color Selection */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Try Other Colors</h5>
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={resetCustomization}
              >
                ↻
              </Button>
            </div>
            <Row className="g-2">
              {colorThemes.map((theme, index) => (
                <Col key={index} xs={3} md={2}>
                  <Button
                    variant={selectedColor === index ? "primary" : "outline-secondary"}
                    className="color-btn w-100"
                    onClick={() => setSelectedColor(index)}
                  >
                    <div className="color-preview">
                      <div 
                        className="color-circle" 
                        style={{ backgroundColor: theme.primary }}
                      ></div>
                      <div 
                        className="color-circle" 
                        style={{ backgroundColor: theme.secondary }}
                      ></div>
                    </div>
                  </Button>
                </Col>
              ))}
            </Row>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" size="lg" className="me-2">
            Buy Now
          </Button>
          <Button variant="outline-primary" size="lg">
            Learn how to use this template
          </Button>
        </Modal.Footer>
      </Modal>
      </div>
  )
}

export default App
