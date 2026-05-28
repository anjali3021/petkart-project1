// ==============================
// FULL UPGRADED Doctor.jsx
// ==============================

import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button
} from "react-bootstrap";

import {
  useState
} from "react";

import {
  FaUserMd,
  FaPaw,
  FaCalendarAlt,
  FaHeartbeat
} from "react-icons/fa";

import CustomNavbar from "../components/Navbar";
import Footer from "../components/Footer";

import API from "../services/api";

function Doctor() {

  const [data, setData] = useState({

    name: "",

    email: "",

    petType: "Dog",

    problem: "",

    date: ""

  });

  // =========================
  // BOOK APPOINTMENT
  // =========================

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/appointments",
        data
      );

      alert(
        "Appointment Booked Successfully ✅"
      );

      setData({

        name: "",

        email: "",

        petType: "Dog",

        problem: "",

        date: ""

      });

    }

    catch (error) {

      console.log(error);

      alert(
        "Booking Failed ❌"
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
            "linear-gradient(135deg,#0f172a,#1e293b)",
          minHeight: "45vh",
          display: "flex",
          alignItems: "center",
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
                  color: "#111"
                }}
              >
                🩺 Pet Care Experts
              </span>

              <h1
                className="text-white fw-bold mt-4"
                style={{
                  fontSize: "65px",
                  lineHeight: "1.2"
                }}
              >
                Book Your
                <span className="text-warning">
                  {" "}Pet Doctor
                </span>
              </h1>

              <p
                className="text-light mt-4"
                style={{
                  fontSize: "18px",
                  maxWidth: "500px"
                }}
              >
                Get expert veterinary care
                for your lovely pets ❤️
              </p>

            </Col>

            {/* IMAGE */}

            <Col
              lg={6}
              className="text-center"
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
                alt=""
                className="img-fluid floating-img"
                style={{
                  maxHeight: "350px"
                }}
              />

            </Col>

          </Row>

        </Container>

      </section>

      {/* FORM */}

      <section
        style={{
          background: "#f8fafc",
          padding: "80px 0"
        }}
      >

        <Container>

          <Row className="justify-content-center">

            <Col lg={8}>

              <Card
                className="border-0 shadow-lg rounded-5 overflow-hidden"
              >

                <Row className="g-0">

                  {/* LEFT */}

                  <Col
                    lg={5}
                    style={{
                      background:
                        "linear-gradient(135deg,#facc15,#f59e0b)",
                      padding: "50px 35px",
                      color: "#111"
                    }}
                  >

                    <h2 className="fw-bold mb-4">
                      🐾 Why Choose Us?
                    </h2>

                    <div className="mb-4">

                      <h5 className="fw-bold">
                        <FaUserMd />
                        {" "}Expert Doctors
                      </h5>

                      <p>
                        Experienced veterinary specialists.
                      </p>

                    </div>

                    <div className="mb-4">

                      <h5 className="fw-bold">
                        <FaHeartbeat />
                        {" "}24/7 Support
                      </h5>

                      <p>
                        Emergency pet care anytime.
                      </p>

                    </div>

                    <div>

                      <h5 className="fw-bold">
                        <FaPaw />
                        {" "}Pet Friendly
                      </h5>

                      <p>
                        Comfortable environment for pets.
                      </p>

                    </div>

                  </Col>

                  {/* RIGHT */}

                  <Col lg={7}>

                    <div className="p-5">

                      <h2
                        className="fw-bold mb-4"
                        style={{
                          color: "#0f172a"
                        }}
                      >

                        <FaCalendarAlt
                          className="text-warning"
                        />

                        {" "}Book Appointment

                      </h2>

                      <Form
                        onSubmit={handleSubmit}
                      >

                        {/* NAME */}

                        <Form.Control
                          type="text"
                          placeholder="Your Name"
                          className="mb-4 p-3 rounded-4"
                          value={data.name}
                          onChange={(e) =>
                            setData({

                              ...data,

                              name:
                                e.target.value

                            })
                          }
                        />

                        {/* EMAIL */}

                        <Form.Control
                          type="email"
                          placeholder="Your Email"
                          className="mb-4 p-3 rounded-4"
                          value={data.email}
                          onChange={(e) =>
                            setData({

                              ...data,

                              email:
                                e.target.value

                            })
                          }
                        />

                        {/* PET */}

                        <Form.Select
                          className="mb-4 p-3 rounded-4"
                          value={data.petType}
                          onChange={(e) =>
                            setData({

                              ...data,

                              petType:
                                e.target.value

                            })
                          }
                        >

                          <option>Dog</option>
                          <option>Cat</option>
                          <option>Bird</option>
                          <option>Rabbit</option>

                        </Form.Select>

                        {/* PROBLEM */}

                        <Form.Control
                          as="textarea"
                          rows={4}
                          placeholder="Describe problem..."
                          className="mb-4 p-3 rounded-4"
                          value={data.problem}
                          onChange={(e) =>
                            setData({

                              ...data,

                              problem:
                                e.target.value

                            })
                          }
                        />

                        {/* DATE */}

                        <Form.Control
                          type="date"
                          className="mb-4 p-3 rounded-4"
                          value={data.date}
                          onChange={(e) =>
                            setData({

                              ...data,

                              date:
                                e.target.value

                            })
                          }
                        />

                        {/* BUTTON */}

                        <Button
                          type="submit"
                          className="w-100 py-3 rounded-4 fw-bold border-0"
                          style={{
                            background:
                              "linear-gradient(90deg,#facc15,#f59e0b)",
                            color: "#111",
                            fontSize: "18px"
                          }}
                        >

                          Book Appointment 🩺

                        </Button>

                      </Form>

                    </div>

                  </Col>

                </Row>

              </Card>

            </Col>

          </Row>

        </Container>

      </section>

      <Footer />

    </>

  );

}

export default Doctor;