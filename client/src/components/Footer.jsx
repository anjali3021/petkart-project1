import {
  Container,
  Row,
  Col
} from "react-bootstrap";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaHeart,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

import {
  Link
} from "react-router-dom";

function Footer() {

  return (

    <footer
      style={{
        background:
          "linear-gradient(135deg,#0f172a,#111827,#1e293b)",
        color: "white",
        marginTop: "80px",
        position: "relative",
        overflow: "hidden"
      }}
    >

      {/* TOP DESIGN */}

      <div
        style={{
          height: "6px",
          background:
            "linear-gradient(90deg,#facc15,#f59e0b,#facc15)"
        }}
      />

      <Container className="py-5">

        <Row className="gy-5">

          {/* BRAND */}

          <Col lg={4} md={6}>

            <h1
              className="fw-bold text-warning"
              style={{
                fontSize: "40px"
              }}
            >
              🐾 PetKart
            </h1>

            <p
              className="mt-4 text-light"
              style={{
                lineHeight: "30px",
                fontSize: "17px"
              }}
            >
              Premium pet care platform for
              shopping, doctor appointments,
              donations and happy pets ❤️
            </p>

            <div className="d-flex gap-3 mt-4">

              {/* INSTAGRAM */}

              <a
                href="https://www.instagram.com/thedoghouse_05?igsh=OGFlejliMWF1ZTlr"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "22px",
                  textDecoration: "none",
                  transition: "0.3s"
                }}
              >
                <FaInstagram />
              </a>

              {/* FACEBOOK */}

              <a
                href="#"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#1877f2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "20px",
                  textDecoration: "none"
                }}
              >
                <FaFacebookF />
              </a>

              {/* TWITTER */}

              <a
                href="#"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#1DA1F2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "20px",
                  textDecoration: "none"
                }}
              >
                <FaTwitter />
              </a>

              {/* YOUTUBE */}

              <a
                href="#"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#ff0000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "20px",
                  textDecoration: "none"
                }}
              >
                <FaYoutube />
              </a>

            </div>

          </Col>

          {/* QUICK LINKS */}

          <Col lg={4} md={6}>

            <h3 className="fw-bold mb-4 text-warning">

              Quick Links

            </h3>

            <div className="d-flex flex-column gap-3">

              <Link
                to="/"
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "17px"
                }}
              >
                🏠 Home
              </Link>

              <Link
                to="/shop"
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "17px"
                }}
              >
                🛒 Shop
              </Link>

              <Link
                to="/doctor"
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "17px"
                }}
              >
                🩺 Doctors
              </Link>

              <Link
                to="/donate"
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "17px"
                }}
              >
                ❤️ Donate
              </Link>

              <Link
                to="/orders"
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  fontSize: "17px"
                }}
              >
                📦 Orders
              </Link>

            </div>

          </Col>

          {/* CONTACT */}

          <Col lg={4} md={12}>

            <h3 className="fw-bold mb-4 text-warning">

              Contact Info

            </h3>

            <div className="d-flex mb-4">

              <FaPhoneAlt
                className="me-3 mt-1 text-warning"
              />

              <div>

                <h6 className="fw-bold">
                  Phone
                </h6>

                <p className="text-light mb-0">
                  +91 9022700810
                </p>

              </div>

            </div>

            <div className="d-flex mb-4">

              <FaEnvelope
                className="me-3 mt-1 text-warning"
              />

              <div>

                <h6 className="fw-bold">
                  Email
                </h6>

                <p className="text-light mb-0">
                  petkart@gmail.com
                </p>

              </div>

            </div>

            <div className="d-flex">

              <FaMapMarkerAlt
                className="me-3 mt-1 text-warning"
              />

              <div>

                <h6 className="fw-bold">
                  Location
                </h6>

                <p className="text-light mb-0">
                  Sangli, Maharashtra
                </p>

              </div>

            </div>

          </Col>

        </Row>

        {/* DIVIDER */}

        <hr
          style={{
            borderColor: "#374151",
            marginTop: "50px"
          }}
        />

        {/* COPYRIGHT */}

        <div
          className="d-flex flex-column flex-md-row justify-content-between align-items-center"
        >

          <p className="mb-2 mb-md-0 text-light">

            © 2026 PetKart. All Rights Reserved.

          </p>

          <p className="text-light mb-0">

            Made with{" "}

            <FaHeart
              className="text-danger mx-1"
            />

            by AJ ❤️

          </p>

        </div>

      </Container>

    </footer>

  );

}

export default Footer;