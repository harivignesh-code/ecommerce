import React from 'react'
import logo from "../Assets/logo.png"
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Carousel from 'react-bootstrap/Carousel';
import big1 from '../Assets/big 1.png'
import big2 from '../Assets/big 2.png'

const Page1 = () => {
  return (
    <div>

      <div className='top'>
        <img src={logo} alt="logo" />
        <div className='allcategories'>
          <Form.Select aria-label="Default select example">
            <option>All Categories</option>
            <option value="1">Grocery</option>
            <option value="2">Breakfast & Dairy</option>
            <option value="3">Vegtables</option>
             <option value="4">Milk & Dairies</option>
              <option value="5">Pet Food & Toy</option>
          </Form.Select>
        </div>

        <span className='searchDiv'>
          <input type="text" class="form-control searchBar "
            placeholder='Search for a product, categories or brand...'
            aria-label="Text input with dropdown button" />
        </span>

        <label className='profile'>Profile</label>
        <label className='profile1'>Wishlist</label>
        <label className='profile2'>Cart</label>
      </div>
  



      <div className='navbarthan'>
        
        
         <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid="xxl">
         <NavDropdown className='browcategories' title="Browser Categories" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Vegtables</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Grocery
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Milk and Cake</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
               Snacks
              </NavDropdown.Item>
            </NavDropdown>

        <Navbar.Brand href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Home</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Shop</Nav.Link>
            <Nav.Link href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Page</Nav.Link>
             <Nav.Link href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Ventors</Nav.Link>
            <Nav.Link href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Blog</Nav.Link>
            <Nav.Link href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Contact us</Nav.Link>
            <label className='contact'>Need any help! call us <br /> +2 871 382 023</label>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>


    <div className='thirdline'>
      <label className='vendorlist'><p className='shop'>Shop</p></label>
      <Nav.Link className='home' href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Vendor</Nav.Link>
      <Nav.Link className='home1' href="https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-html-bootstrap-template-multipurpose/full_screen_preview/53902171">Shop</Nav.Link>
    </div>
      </div>

      <div>
         {/* <Carousel>
      <Carousel.Item>
        <img src={big1} text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={big2} text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel> */}

      </div>



      <div className='showing1'>
        <label className='showing'>Showing 1-20 of 85 Results</label>
         <span className='searchDiv1'>
          <input type="text" class="form-control searchBar "
            placeholder='Search Vendors Name or ID...'
            aria-label="Text input with dropdown button" />
        </span>
        <span className='sortby'>Sort by:</span>
        <div className='allcategories11'>
          <Form.Select aria-label="Default select example">
            <option>All </option>
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
          </Form.Select>
        </div>
        

      </div>

    </div>





  )
}

export default Page1