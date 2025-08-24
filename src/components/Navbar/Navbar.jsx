import { useEffect, useState } from "react"
import { Container, Nav, Navbar, Dropdown } from "react-bootstrap"
import "./navbar.css"
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { LogIn, LogOut, User, Settings } from "lucide-react"
import { isLoggedIn, getCurrentUser, logoutUser, isAdmin } from "../../services/auth"

// REMOVED: No longer importing the logo file

const NavBar = () => {
  const { cartList } = useSelector((state) => state.cart)
  const [expand, setExpand] = useState(false)
  const [isFixed, setIsFixed] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()

  // Check login status
  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = isLoggedIn()
      setLoggedIn(loginStatus)

      if (loginStatus) {
        setCurrentUser(getCurrentUser())
      } else {
        setCurrentUser(null)
      }
    }

    checkLoginStatus()
    window.addEventListener("storage", checkLoginStatus)
    return () => {
      window.removeEventListener("storage", checkLoginStatus)
    }
  }, [])

  // Handle logout
  const handleLogout = () => {
    logoutUser()
    setLoggedIn(false)
    setCurrentUser(null)
    navigate("/login")
  }

  // fixed Header
  useEffect(() => {
    const scrollHandler = () => {
      if (window.scrollY >= 100) {
        setIsFixed(true)
      } else {
        setIsFixed(false)
      }
    }
    window.addEventListener("scroll", scrollHandler)
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <Navbar fixed="top" expand="md" className={isFixed ? "navbar fixed" : "navbar"}>
      <Container className="navbar-container">
        {/* MODIFICATION: Using the public path for the logo image */}
        <Navbar.Brand as={Link} to="/">
          <img src="/image_4ee991.png" alt="" className="navbar-logo" />
        </Navbar.Brand>
        
        {/* Media cart and toggle */}
        <div className="d-flex align-items-center">
          <div className="media-cart">
            {!loggedIn && (
                 <Link aria-label="Go to Login Page" to="/login" className="me-3">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="nav-icon">
                   <path
                     fillRule="evenodd"
                     d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-G9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                     clipRule="evenodd"
                   />
                 </svg>
               </Link>
            )}
            <Link aria-label="Go to Cart Page" to="/cart" className="cart" data-num={cartList.length}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="nav-icon">
                <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
              </svg>
            </Link>
          </div>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            onClick={() => setExpand(expand ? false : "expanded")}
          >
            <span></span>
            <span></span>
            <span></span>
          </Navbar.Toggle>
        </div>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="justify-content-end flex-grow-1 pe-3">
            <Nav.Item>
              <Link aria-label="Go to Home Page" className="navbar-link" to="/" onClick={() => setExpand(false)}>
                <span className="nav-link-label">Home</span>
              </Link>
            </Nav.Item>

            <Nav.Item>
              <Link aria-label="Go to Cart Page" className="navbar-link" to="/cart" onClick={() => setExpand(false)}>
                <span className="nav-link-label">Cart</span>
              </Link>
            </Nav.Item>

            <Nav.Item>
              {loggedIn ? (
                <div className="user-menu">
                  <Dropdown>
                    <Dropdown.Toggle variant="link" id="dropdown-basic" className="user-dropdown">
                      <User size={18} className="me-1" />
                      <span className="username">Hello, {currentUser?.email?.split("@")[0]}</span>
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      {isAdmin() && (
                        <>
                          <Dropdown.Item as={Link} to="/admin" className="admin-link">
                            <Settings size={16} className="me-1" /> Admin Dashboard
                          </Dropdown.Item>
                          <Dropdown.Divider />
                        </>
                      )}
                      <Dropdown.Item as={Link} to="/profile">
                        Profile
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/orders">
                        Orders
                      </Dropdown.Item>
                      <Dropdown.Divider />
                      <Dropdown.Item onClick={handleLogout}>
                        <LogOut size={16} className="me-1" /> Logout
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              ) : (
                <Link
                  aria-label="Go to Login Page"
                  className="navbar-link d-none d-md-block"
                  to="/login"
                  onClick={() => setExpand(false)}
                >
                  <LogIn color="#6F4E37" />
                </Link>
              )}
            </Nav.Item>

            <Nav.Item className="expanded-cart">
              <Link aria-label="Go to Cart Page" to="/cart" className="cart" data-num={cartList.length}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="nav-icon">
                  <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                </svg>
              </Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar;