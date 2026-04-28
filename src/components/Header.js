import React from 'react';
import {Navbar,Nav,Container,NavDropdown,Image, NavbarCollapse} from 'react-bootstrap';
const Header=()=>{
      return(<header>
     <Navbar className='navbar-style' expand="lg">
      <Container> 
      <Navbar.Brand href="#">
      <Image className="logo-img-style" src='images/vtu logo.jpg' alt='VTU' roundedCircle/>
       <h6 className='logo-text-style'>Visvervaya Technological University ,Belagavi</h6>
       </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
  <Navbar.Collapse id="basic-navbar-nav">
    <Nav className="ml-auto">
      <Nav.Link href="#home">Home</Nav.Link>
      <Nav.Link href="#link">About Us</Nav.Link>
      <NavDropdown title="Academic" id="basic-nav-dropdown">
        <NavDropdown.Item href="#">Admission</NavDropdown.Item>
        <NavDropdown.Item href="#">Circular & Notification</NavDropdown.Item>
        <NavDropdown.Item href="#">Certificate Issused</NavDropdown.Item>   
      </NavDropdown>
       <NavDropdown title="Examination" id="basic-nav-dropdown">
        <NavDropdown.Item href="#">Examination Guidelines</NavDropdown.Item>
        <NavDropdown.Item href="#">Examination Application</NavDropdown.Item>
        <NavDropdown.Item href="#">Results</NavDropdown.Item>   
      </NavDropdown>
       <NavDropdown title="VTU Departments" id="basic-nav-dropdown">
        <NavDropdown.Item href="#">Civil Engineering</NavDropdown.Item>
        <NavDropdown.Item href="#">Computer Science Engineering</NavDropdown.Item>
        <NavDropdown.Item href="#">Electronics & Communication </NavDropdown.Item>   
      </NavDropdown>
       <NavDropdown title="Staff Login" id="basic-nav-dropdown">
        <NavDropdown.Item href="#">Login as Admin</NavDropdown.Item>  
      </NavDropdown>
    </Nav>
    </Navbar.Collapse> 
       </Container>
     </Navbar>
      </header>)
}
export default Header
