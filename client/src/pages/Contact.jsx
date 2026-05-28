
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button
} from "react-bootstrap";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

import {
  useState
} from "react";

import CustomNavbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {

  const [form, setForm] = useState({

    name: "",
    email: "",
    message: ""

  });

  // SUBMIT

  const handleSubmit = (e) => {

    e.preventDefault();

    // VALIDATION

    if (
      !form.name ||
      !form.email ||
      !form.message
    ) {

      alert(
        "Please fill all fields ⚠️"
      );

      return;

    }

    // WHATSAPP MESSAGE

    const whatsappMessage =

      `Hello PetKart 👋

Name: ${form.name}

Email: ${form.email}

Message: ${form.message}`;

    // WHATSAPP OPEN

    window.open(

      `https://wa.me/919022700810?text=${encodeURIComponent(
        whatsappMessage
      )}`,

      "_blank"

    );

    // EMAIL OPEN

    window.location.href =

      `mailto:petkart@gmail.com?subject=PetKart Contact&body=${encodeURIComponent(
        whatsappMessage
      )}`;

    // RESET

    setForm({

      name: "",
      email: "",
      message: ""

    });

  };

  return (

    <>

      <CustomNavbar />

      {/* HERO */}

      <section
        style={{

          background:
            "linear-gradient(135deg,#0f172a,#1e293b)",

          padding: "100px 0",

          color: "#fff",

          textAlign: "center"

        }}
      >

        <Container>

          <h1
            className="fw-bold"
            style={{
              fontSize: "65px"
            }}
          >

            Contact Us 📞

          </h1>

          <p
            className="mt-3"
            style={{
              fontSize: "20px",
              opacity: 0.8
            }}
          >

            We would love to hear from you ❤️

          </p>

        </Container>

      </section>

      {/* CONTACT */}

      <Container className="py-5">

        <Row className="g-4">

          {/* LEFT */}

          <Col lg={5}>

            <Card
              className="border-0 shadow-lg rounded-5 p-4 h-100"
              style={{
                background:
                  "linear-gradient(135deg,#ffffff,#f8fafc)"
              }}
            >

              <h2 className="fw-bold mb-4">

                Get In Touch

              </h2>

              {/* PHONE */}

              <div
                className="d-flex align-items-center mb-4"
              >

                <div
                  style={{

                    width: "60px",

                    height: "60px",

                    borderRadius: "18px",

                    background:
                      "#dcfce7",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    marginRight: "15px"

                  }}
                >

                  <FaPhoneAlt
                    size={24}
                    className="text-success"
                  />

                </div>

                <div>

                  <h5 className="fw-bold">
                    Phone
                  </h5>

                  <p className="text-muted mb-0">
                    +91 9022700810
                  </p>

                </div>

              </div>

              {/* EMAIL */}

              <div
                className="d-flex align-items-center mb-4"
              >

                <div
                  style={{

                    width: "60px",

                    height: "60px",

                    borderRadius: "18px",

                    background:
                      "#fee2e2",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    marginRight: "15px"

                  }}
                >

                  <FaEnvelope
                    size={24}
                    className="text-danger"
                  />

                </div>

                <div>

                  <h5 className="fw-bold">
                    Email
                  </h5>

                  <p className="text-muted mb-0">
                    petkart@gmail.com
                  </p>

                </div>

              </div>

              {/* ADDRESS */}

              <div
                className="d-flex align-items-center mb-4"
              >

                <div
                  style={{

                    width: "60px",

                    height: "60px",

                    borderRadius: "18px",

                    background:
                      "#dbeafe",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    marginRight: "15px"

                  }}
                >

                  <FaMapMarkerAlt
                    size={24}
                    className="text-primary"
                  />

                </div>

                <div>

                  <h5 className="fw-bold">
                    Address
                  </h5>

                  <p className="text-muted mb-0">
                    Sangli, Maharashtra, India
                  </p>

                </div>

              </div>

              {/* SOCIAL */}

              <h5 className="fw-bold mt-4 mb-3">

                Follow Us

              </h5>

              <div className="d-flex gap-3">

                <a
                  href="https://www.instagram.com/thedoghouse_05?igsh=OGFlejliMWF1ZTlr"
                  target="_blank"
                  rel="noreferrer"
                  style={{

                    width: "55px",

                    height: "55px",

                    borderRadius: "50%",

                    background:
                      "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    color: "#fff",

                    fontSize: "24px",

                    textDecoration: "none"

                  }}
                >

                  <FaInstagram />

                </a>

                <a
                  href="https://wa.me/919022700810"
                  target="_blank"
                  rel="noreferrer"
                  style={{

                    width: "55px",

                    height: "55px",

                    borderRadius: "50%",

                    background:
                      "#25D366",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    color: "#fff",

                    fontSize: "24px",

                    textDecoration: "none"

                  }}
                >

                  <FaWhatsapp />

                </a>

              </div>

            </Card>

          </Col>

          {/* RIGHT */}

          <Col lg={7}>

            <Card
              className="border-0 shadow-lg rounded-5 p-4"
            >

              <h2 className="fw-bold mb-4">

                Send Message ✉️

              </h2>

              <Form onSubmit={handleSubmit}>

                {/* NAME */}

                <Form.Group className="mb-4">

                  <Form.Label className="fw-bold">

                    Your Name

                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value
                      })
                    }
                    className="p-3 rounded-4"
                  />

                </Form.Group>

                {/* EMAIL */}

                <Form.Group className="mb-4">

                  <Form.Label className="fw-bold">

                    Email Address

                  </Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value
                      })
                    }
                    className="p-3 rounded-4"
                  />

                </Form.Group>

                {/* MESSAGE */}

                <Form.Group className="mb-4">

                  <Form.Label className="fw-bold">

                    Message

                  </Form.Label>

                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Write your message..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value
                      })
                    }
                    className="p-3 rounded-4"
                  />

                </Form.Group>

                {/* BUTTON */}

                <Button
                  type="submit"
                  className="w-100 py-3 rounded-4 border-0 fw-bold"
                  style={{

                    background:
                      "linear-gradient(135deg,#22c55e,#16a34a)",

                    fontSize: "18px"

                  }}
                >

                  Send Message 

                </Button>

              </Form>

            </Card>

          </Col>

        </Row>

      </Container>

     
      

      <Footer />

    </>

  );

}

export default Contact;

