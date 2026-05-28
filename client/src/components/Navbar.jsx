import {
  Navbar,
  Nav,
  Container,
  Button
} from "react-bootstrap";

import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  FaUserCircle,
  FaShoppingCart,
  FaUserMd,
  FaHandHoldingHeart,
  FaBox,
  FaBars
} from "react-icons/fa";

function CustomNavbar() {

  const navigate = useNavigate();

  const location = useLocation();

  // ================= USER =================

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  // ================= LOGOUT =================

  const handleLogout = () => {

    localStorage.removeItem("user");

    localStorage.removeItem("token");

    navigate("/login");

  };

  // ================= ACTIVE LINK =================

  const activeLink = (path) => {

    return location.pathname === path
      ? "text-warning fw-bold"
      : "text-white";

  };

  // ================= PROTECTED ROUTE =================

  const protectedRoute = (path) => {

    if (!user) {

      localStorage.setItem(
        "redirectAfterLogin",
        path
      );

      navigate("/login");

      return;

    }

    navigate(path);

  };

  return (

    <Navbar
      expand="lg"
      sticky="top"
      collapseOnSelect
      style={{
        background: "#0f172a",
        padding: "14px 0",
        boxShadow:
          "0 4px 20px rgba(0,0,0,0.3)",
        zIndex: 999
      }}
    >

      <Container>

        {/* ================= LOGO ================= */}

        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold fs-2 text-warning d-flex align-items-center gap-2"
          style={{
            letterSpacing: "1px"
          }}
        >

          🐾 PetKart

        </Navbar.Brand>

        {/* ================= MOBILE TOGGLE ================= */}

        <Navbar.Toggle
          aria-controls="navbar"
          style={{
            background: "#facc15",
            border: "none"
          }}
        >

          <FaBars color="black" />

        </Navbar.Toggle>

        <Navbar.Collapse id="navbar">

          <Nav className="ms-auto align-items-center gap-lg-4 gap-3 text-center">

            {/* HOME */}

            <Nav.Link
              as={Link}
              to="/"
              className={activeLink("/")}
            >

              Home

            </Nav.Link>

            {/* SHOP */}

            <Nav.Link
              onClick={() =>
                protectedRoute("/shop")
              }
              className={activeLink("/shop")}
              style={{
                cursor: "pointer"
              }}
            >

              Shop

            </Nav.Link>

            {/* DOCTOR */}

            <Nav.Link
              onClick={() =>
                protectedRoute("/doctor")
              }
              className={activeLink("/doctor")}
              style={{
                cursor: "pointer"
              }}
            >

              <FaUserMd className="me-1" />

              Doctors

            </Nav.Link>

            {/* DONATE */}

            <Nav.Link
              onClick={() =>
                protectedRoute("/donate")
              }
              className={activeLink("/donate")}
              style={{
                cursor: "pointer"
              }}
            >

              <FaHandHoldingHeart className="me-1" />

              Donate

            </Nav.Link>

            {/* CONTACT */}

            <Nav.Link
              onClick={() =>
                protectedRoute("/contact")
              }
              className={activeLink("/contact")}
              style={{
                cursor: "pointer"
              }}
            >

              Contact

            </Nav.Link>

            {/* ADMIN */}

            {
              user?.isAdmin && (

                <Nav.Link
                  as={Link}
                  to="/admin"
                  className={activeLink("/admin")}
                >

                  Admin

                </Nav.Link>

              )
            }

            {/* CART */}

            <Button
              onClick={() =>
                protectedRoute("/cart")
              }
              style={{
                background: "#facc15",
                border: "none",
                color: "black",
                padding: "10px 22px",
                borderRadius: "50px",
                fontWeight: "bold"
              }}
            >

              <FaShoppingCart className="me-2" />

              Cart

            </Button>

            {/* ORDERS */}

            <Button
              onClick={() =>
                protectedRoute("/orders")
              }
              style={{
                background: "#4ade80",
                border: "none",
                color: "black",
                padding: "10px 22px",
                borderRadius: "50px",
                fontWeight: "bold"
              }}
            >

              <FaBox className="me-2" />

              My Orders

            </Button>

            {/* ================= LOGIN / REGISTER ================= */}

            {!user ? (

              <div className="d-flex gap-3 flex-lg-row flex-column">

                {/* LOGIN */}

                <Button
                  as={Link}
                  to="/login"
                  variant="outline-warning"
                  className="rounded-pill px-4 fw-bold"
                >

                  Login

                </Button>

                {/* REGISTER */}

                <Button
                  as={Link}
                  to="/register"
                  className="rounded-pill px-4 fw-bold"
                  style={{
                    background: "#facc15",
                    border: "none",
                    color: "black"
                  }}
                >

                  Register

                </Button>

              </div>

            ) : (

              <div className="d-flex align-items-center gap-3 flex-lg-row flex-column">

                {/* USER */}

                <div
                  className="text-white fw-bold d-flex align-items-center gap-2"
                  style={{
                    fontSize: "17px"
                  }}
                >

                  <FaUserCircle
                    size={28}
                    color="#facc15"
                  />

                  {user?.name}

                </div>

                {/* LOGOUT */}

                <Button
                  onClick={handleLogout}
                  variant="danger"
                  className="rounded-pill px-4 fw-bold"
                >

                  Logout

                </Button>

              </div>

            )}

          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>

  );

}

export default CustomNavbar;