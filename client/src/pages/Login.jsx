import { useState } from "react";

import {
  Container,
  Form,
  Button,
  Card,
  Row,
  Col
} from "react-bootstrap";

import {
  loginUser
} from "../services/api";

import {
  useNavigate,
  Link
} from "react-router-dom";

import CustomNavbar from "../components/Navbar";

function Login() {

  const [data, setData] =
    useState({
      email: "",
      password: ""
    });

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  // ================= LOGIN =================

  const submit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const res =
        await loginUser(data);

      // SAVE USER

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      // SAVE TOKEN

      if (res.data.token) {

        localStorage.setItem(
          "token",
          res.data.token
        );

      }

      alert("Login Successful ✅");

      navigate("/");

      window.location.reload();

    }

    catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed ❌"
      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <>

      <CustomNavbar />

      {/* MAIN SECTION */}

      <div
        className="min-vh-100 d-flex align-items-center position-relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#111827,#1e293b)"
        }}
      >

        {/* GLOW EFFECTS */}

        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            background: "#facc15",
            borderRadius: "50%",
            top: "-120px",
            left: "-120px",
            filter: "blur(120px)",
            opacity: 0.25
          }}
        />

        <div
          style={{
            position: "absolute",
            width: "350px",
            height: "350px",
            background: "#fb923c",
            borderRadius: "50%",
            bottom: "-120px",
            right: "-120px",
            filter: "blur(120px)",
            opacity: 0.25
          }}
        />

        <Container>

          <Row className="align-items-center justify-content-center">

            {/* LEFT SIDE */}

            <Col lg={6} className="text-center mb-5 mb-lg-0">

              <img
                src="https://cdn.pixabay.com/photo/2017/09/25/13/12/dog-2785074_1280.png"
                alt=""
                className="img-fluid"
                style={{
                  maxHeight: "500px",
                  animation:
                    "float 3s ease-in-out infinite"
                }}
              />

              <h1
                className="fw-bold text-warning mt-4"
                style={{
                  fontSize: "55px"
                }}
              >

                Welcome To PetKart 🐾

              </h1>

              <p
                className="text-light mt-3"
                style={{
                  fontSize: "20px"
                }}
              >

                Login to shop premium pet
                products, donate for pets
                and book appointments ❤️

              </p>

            </Col>

            {/* RIGHT SIDE */}

            <Col lg={5}>

              <Card
                className="border-0 shadow-lg rounded-5 overflow-hidden"
                style={{
                  background:
                    "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(20px)"
                }}
              >

                <div className="p-5">

                  {/* HEADER */}

                  <div className="text-center mb-4">

                    <div
                      style={{
                        fontSize: "70px"
                      }}
                    >
                      🔐
                    </div>

                    <h2 className="fw-bold text-warning">

                      Login Account

                    </h2>

                    <p className="text-light">

                      Continue your pet shopping

                    </p>

                  </div>

                  {/* FORM */}

                  <Form onSubmit={submit}>

                    {/* EMAIL */}

                    <Form.Group className="mb-4">

                      <Form.Label className="text-white fw-bold">

                        Email Address

                      </Form.Label>

                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        value={data.email}
                        onChange={(e) =>
                          setData({
                            ...data,
                            email:
                              e.target.value
                          })
                        }
                        className="rounded-pill p-3 border-0 shadow-sm"
                      />

                    </Form.Group>

                    {/* PASSWORD */}

                    <Form.Group className="mb-4">

                      <Form.Label className="text-white fw-bold">

                        Password

                      </Form.Label>

                      <Form.Control
                        type="password"
                        placeholder="Enter password"
                        value={data.password}
                        onChange={(e) =>
                          setData({
                            ...data,
                            password:
                              e.target.value
                          })
                        }
                        className="rounded-pill p-3 border-0 shadow-sm"
                      />

                    </Form.Group>

                    {/* BUTTON */}

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-100 py-3 rounded-pill fw-bold border-0"
                      style={{
                        background:
                          "linear-gradient(90deg,#facc15,#f59e0b)",
                        color: "#000",
                        fontSize: "18px"
                      }}
                    >

                      {
                        loading
                          ? "Please Wait..."
                          : "Login Now 🚀"
                      }

                    </Button>

                  </Form>

                  {/* REGISTER */}

                  <div className="text-center mt-4">

                    <span className="text-light">

                      Don’t have an account?

                    </span>

                    <Link
                      to="/register"
                      className="text-warning fw-bold text-decoration-none ms-2"
                    >

                      Register

                    </Link>

                  </div>

                </div>

              </Card>

            </Col>

          </Row>

        </Container>

      </div>

      {/* FLOAT ANIMATION */}

      <style>

        {`

          @keyframes float {

            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-15px);
            }

            100% {
              transform: translateY(0px);
            }

          }

        `}

      </style>

    </>

  );

}

export default Login;