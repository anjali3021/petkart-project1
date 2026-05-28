import {
  Container,
  Row,
  Col,
  Button
} from "react-bootstrap";

import {
  useNavigate
} from "react-router-dom";

import CustomNavbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {

  const navigate = useNavigate();

  // ================= PROTECTED ROUTE =================

  const handleProtectedRoute = (path) => {

    const user =
      localStorage.getItem("user");

    if (!user) {

      localStorage.setItem(
        "redirectAfterLogin",
        path
      );

      navigate("/login");

    }

    else {

      navigate(path);

    }

  };

  return (

    <>

      <CustomNavbar />

      {/* HERO SECTION */}

      <section className="min-vh-100 d-flex align-items-center bg-dark text-white overflow-hidden position-relative">

        {/* BACKGROUND IMAGE */}

        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-50">

          <img
            src="https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1400"
            alt=""
            className="w-100 h-100 object-fit-cover"
          />

        </div>

        <Container className="position-relative z-1">

          <Row className="align-items-center">

            {/* LEFT */}

            <Col lg={6}>

              <span className="bg-warning text-dark px-4 py-2 rounded-pill fw-bold shadow">

                🐾 Premium Pet Store

              </span>

              <h1
                className="fw-bold mt-4"
                style={{
                  fontSize: "70px",
                  lineHeight: "1.2"
                }}
              >

                Everything Your

                <span className="text-warning">

                  {" "}Pet Needs ❤️

                </span>

              </h1>

              <p className="text-light mt-4 fs-5">

                Buy premium food,
                toys, medicines and
                accessories for your
                lovely pets.

              </p>

              <div className="mt-4 d-flex gap-3 flex-wrap">

                {/* SHOP BUTTON */}

                <Button
                  variant="warning"
                  size="lg"
                  className="rounded-pill px-5 py-3 fw-bold shadow"
                  onClick={() =>
                    handleProtectedRoute("/shop")
                  }
                >

                  Shop Now 🛒

                </Button>

                {/* DOCTOR BUTTON */}

                <Button
                  variant="outline-light"
                  size="lg"
                  className="rounded-pill px-5 py-3"
                  onClick={() =>
                    handleProtectedRoute("/doctor")
                  }
                >

                  Book Doctor

                </Button>

              </div>

            </Col>

            {/* RIGHT IMAGE */}

            <Col
              lg={6}
              className="text-center mt-5 mt-lg-0"
            >

              <img
                src="https://cdn.pixabay.com/photo/2017/09/25/13/12/dog-2785074_1280.png"
                alt=""
                className="img-fluid floating-img"
                style={{
                  maxHeight: "600px"
                }}
              />

            </Col>

          </Row>

        </Container>

      </section>

      {/* CATEGORY SECTION */}

      <section className="py-5 bg-light">

        <Container>

          <div className="text-center mb-5">

            <h1 className="fw-bold">

              Shop By Category

            </h1>

            <p className="text-muted">

              Explore premium collections for pets ❤️

            </p>

          </div>

          <Row>

            {/* DOG */}

            <Col lg={4} md={6} className="mb-4">

              <div
                className="bg-white shadow rounded-5 overflow-hidden text-center p-4 h-100"
                style={{
                  cursor: "pointer",
                  transition: "0.3s"
                }}

                onClick={() =>
                  handleProtectedRoute(
                    "/shop?category=dog"
                  )
                }

              >

                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500"
                  alt=""
                  className="img-fluid rounded-4 mb-4"
                  style={{
                    height: "250px",
                    width: "100%",
                    objectFit: "cover"
                  }}
                />

                <h3 className="fw-bold">

                  🐶 Dog Products

                </h3>

                <p className="text-muted">

                  Food, toys, collars & more

                </p>

              </div>

            </Col>

            {/* CAT */}

            <Col lg={4} md={6} className="mb-4">

              <div
                className="bg-white shadow rounded-5 overflow-hidden text-center p-4 h-100"
                style={{
                  cursor: "pointer"
                }}

                onClick={() =>
                  handleProtectedRoute(
                    "/shop?category=cat"
                  )
                }

              >

                <img
                  src="https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=500"
                  alt=""
                  className="img-fluid rounded-4 mb-4"
                  style={{
                    height: "250px",
                    width: "100%",
                    objectFit: "cover"
                  }}
                />

                <h3 className="fw-bold">

                  🐱 Cat Products

                </h3>

                <p className="text-muted">

                  Premium products for cats

                </p>

              </div>

            </Col>

            {/* MEDICINE */}

            <Col lg={4} md={6} className="mb-4">

              <div
                className="bg-white shadow rounded-5 overflow-hidden text-center p-4 h-100"
                style={{
                  cursor: "pointer"
                }}

                onClick={() =>
                  handleProtectedRoute(
                    "/shop?category=medicine"
                  )
                }

              >

                <img
                  src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500"
                  alt=""
                  className="img-fluid rounded-4 mb-4"
                  style={{
                    height: "250px",
                    width: "100%",
                    objectFit: "cover"
                  }}
                />

                <h3 className="fw-bold">

                  💊 Medicines

                </h3>

                <p className="text-muted">

                  Trusted healthcare products

                </p>

              </div>

            </Col>

          </Row>

        </Container>

      </section>

      {/* DONATION */}

      <section className="bg-dark text-white py-5">

        <Container>

          <Row className="align-items-center">

            <Col lg={6}>

              <img
                src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
                className="img-fluid"
                alt=""
              />

            </Col>

            <Col lg={6}>

              <h1 className="fw-bold">

                Help Homeless Pets ❤️

              </h1>

              <p className="mt-4 fs-5">

                Donate food and medicines
                for rescued pets.

              </p>

              <Button
                variant="warning"
                size="lg"
                className="mt-4 rounded-pill px-5 fw-bold shadow"

                onClick={() =>
                  handleProtectedRoute("/donate")
                }

              >

                Donate Now ❤️

              </Button>

            </Col>

          </Row>

        </Container>

      </section>

      <Footer />

    </>

  );

}

export default Home;