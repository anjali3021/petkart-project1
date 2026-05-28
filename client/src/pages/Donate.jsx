import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  ProgressBar
} from "react-bootstrap";

import { useState } from "react";

import CustomNavbar from "../components/Navbar";
import Footer from "../components/Footer";

import { addDonation } from "../services/api";

import { useNavigate } from "react-router-dom";

function Donate() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [formData, setFormData] =
    useState({

      name: "",
      email: "",
      amount: "",
      message: ""

    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };

  // DONATE

  const handleDonate =
    async (e) => {

    e.preventDefault();

    // 🔒 LOGIN CHECK

    if (!user) {

      alert(
        "Please Login First 🔐"
      );

      navigate("/login");

      return;

    }

    const {
      name,
      email,
      amount,
      message
    } = formData;

    if (
      !name ||
      !email ||
      !amount
    ) {

      alert(
        "Please fill all fields"
      );

      return;

    }

    try {

      await addDonation({

        name,
        email,
        amount,
        message

      });

      alert(
        `Thank You ${name} ❤️ Donation Successful`
      );

      setFormData({

        name: "",
        email: "",
        amount: "",
        message: ""

      });

    }

    catch (error) {

      console.log(error);

      alert(
        "Donation Failed ❌"
      );

    }

  };

  return (

    <>

      <CustomNavbar />

      {/* HERO SECTION */}

      <section
        style={{
          background:
            "linear-gradient(135deg,#111827,#1f2937)",
          padding: "90px 0",
          position: "relative",
          overflow: "hidden"
        }}
      >

        <Container>

          <Row className="align-items-center">

            <Col lg={6}>

              <span
                className="px-4 py-2 rounded-pill fw-bold"
                style={{
                  background: "#facc15",
                  color: "#000"
                }}
              >
                ❤️ Support Pet Welfare
              </span>

              <h1
                className="text-white fw-bold mt-4"
                style={{
                  fontSize: "65px",
                  lineHeight: "1.2"
                }}
              >
                Help Homeless
                <span className="text-warning">
                  {" "}Pets Live Better
                </span>
              </h1>

              <p
                className="text-light mt-4 fs-5"
              >
                Your donation helps us
                provide food, medicines,
                shelter and medical care
                for rescued pets.
              </p>

              <div className="mt-4">

                <h5 className="text-white mb-3">
                  Donation Goal
                </h5>

                <ProgressBar
                  now={75}
                  label="75%"
                  variant="warning"
                  style={{
                    height: "25px",
                    borderRadius: "20px"
                  }}
                />

              </div>

            </Col>

            {/* IMAGE */}

            <Col
              lg={6}
              className="text-center mt-5 mt-lg-0"
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
                alt=""
                className="img-fluid floating-img"
                style={{
                  maxHeight: "420px"
                }}
              />

            </Col>

          </Row>

        </Container>

      </section>

      {/* DONATION FORM */}

      <Container className="py-5">

        <Row className="justify-content-center">

          <Col lg={8}>

            <Card
              className="border-0 shadow-lg rounded-5 overflow-hidden"
            >

              {/* HEADER */}

              <div
                style={{
                  background:
                    "linear-gradient(135deg,#facc15,#f59e0b)",
                  padding: "35px"
                }}
                className="text-center"
              >

                <h1 className="fw-bold text-dark">

                  ❤️ Donate For Pets

                </h1>

                <p className="mb-0 text-dark">

                  Every contribution matters 🐾

                </p>

              </div>

              {/* FORM */}

              <Card.Body className="p-5">

                <Form onSubmit={handleDonate}>

                  {/* NAME */}

                  <Form.Group className="mb-4">

                    <Form.Label className="fw-bold">

                      Your Name

                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="p-3 rounded-4"
                    />

                  </Form.Group>

                  {/* EMAIL */}

                  <Form.Group className="mb-4">

                    <Form.Label className="fw-bold">

                      Email

                    </Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={handleChange}
                      className="p-3 rounded-4"
                    />

                  </Form.Group>

                  {/* AMOUNT */}

                  <Form.Group className="mb-4">

                    <Form.Label className="fw-bold">

                      Donation Amount ₹

                    </Form.Label>

                    <Form.Control
                      type="number"
                      name="amount"
                      placeholder="Enter amount"
                      value={formData.amount}
                      onChange={handleChange}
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
                      rows={3}
                      name="message"
                      placeholder="Write message..."
                      value={formData.message}
                      onChange={handleChange}
                      className="rounded-4"
                    />

                  </Form.Group>

                  {/* QUICK BUTTONS */}

                  <div className="d-flex gap-3 flex-wrap mb-4">

                    {[100, 500, 1000, 5000].map((amt) => (

                      <Button
                        type="button"
                        key={amt}
                        variant="outline-warning"
                        className="rounded-pill px-4 fw-bold"
                        onClick={() =>
                          setFormData({

                            ...formData,

                            amount: amt

                          })
                        }
                      >
                        ₹{amt}
                      </Button>

                    ))}

                  </div>

                  {/* SUBMIT */}

                  <Button
                    type="submit"
                    className="w-100 py-3 fw-bold rounded-4 border-0"
                    style={{
                      background:
                        "linear-gradient(135deg,#22c55e,#16a34a)",
                      fontSize: "20px"
                    }}
                  >

                    ❤️ Donate Now

                  </Button>

                </Form>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>

      <Footer />

    </>

  );

}

export default Donate;