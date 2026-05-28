import { useState } from "react";

import {
  Container,
  Form,
  Button,
  Card
} from "react-bootstrap";

import {
  registerUser
} from "../services/api";

import {
  useNavigate,
  Link
} from "react-router-dom";

import CustomNavbar from "../components/Navbar";

function Register() {

  const [data, setData] =
    useState({
      name: "",
      email: "",
      password: ""
    });

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  // REGISTER

  const submit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await registerUser(data);

      alert(
        "Registered Successfully "
      );

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed "
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <>

      <CustomNavbar />

      {/* REGISTER SECTION */}

      <div
        className="min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#1e293b,#111827)"
        }}
      >

        {/* BACKGROUND EFFECT */}

        <div
          style={{
            position: "absolute",
            width: "350px",
            height: "350px",
            background: "#facc15",
            borderRadius: "50%",
            top: "-120px",
            left: "-120px",
            filter: "blur(100px)",
            opacity: 0.4
          }}
        />

        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            background: "#f97316",
            borderRadius: "50%",
            bottom: "-100px",
            right: "-100px",
            filter: "blur(100px)",
            opacity: 0.3
          }}
        />

        <Container>

          <Card
            className="mx-auto border-0 shadow-lg rounded-5 overflow-hidden"
            style={{
              maxWidth: "450px",
              background:
                "rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)"
            }}
          >

            <div className="p-5">

              {/* TOP */}

              <div className="text-center mb-4">

                <div
                  style={{
                    fontSize: "70px"
                  }}
                >
                  🐾
                </div>

                <h1
                  className="fw-bold text-warning"
                >
                  Create Account
                </h1>

                <p className="text-light">

                  Join PetKart today ❤️

                </p>

              </div>

              {/* FORM */}

              <Form onSubmit={submit}>

                {/* NAME */}

                <Form.Group
                  className="mb-4"
                >

                  <Form.Label
                    className="text-white fw-bold"
                  >
                    Full Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Enter name"
                    value={data.name}
                    onChange={(e) =>
                      setData({
                        ...data,
                        name:
                          e.target.value
                      })
                    }
                    className="p-3 rounded-pill border-0 shadow-sm"
                  />

                </Form.Group>

                {/* EMAIL */}

                <Form.Group
                  className="mb-4"
                >

                  <Form.Label
                    className="text-white fw-bold"
                  >
                    Email
                  </Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={data.email}
                    onChange={(e) =>
                      setData({
                        ...data,
                        email:
                          e.target.value
                      })
                    }
                    className="p-3 rounded-pill border-0 shadow-sm"
                  />

                </Form.Group>

                {/* PASSWORD */}

                <Form.Group
                  className="mb-4"
                >

                  <Form.Label
                    className="text-white fw-bold"
                  >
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
                    className="p-3 rounded-pill border-0 shadow-sm"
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

                  {loading
                    ? "Creating..."
                    : "Register "}

                </Button>

              </Form>

              {/* LOGIN */}

              <div className="text-center mt-4">

                <span className="text-light">
                  Already have an account?
                </span>

                <Link
                  to="/login"
                  className="text-warning fw-bold text-decoration-none ms-2"
                >
                  Login
                </Link>

              </div>

            </div>

          </Card>

        </Container>

      </div>

    </>

  );

}

export default Register;