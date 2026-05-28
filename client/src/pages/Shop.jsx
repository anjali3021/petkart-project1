import {
  Container,
  Row,
  Col,
  Form,
  Card,
  Button,
  Badge
} from "react-bootstrap";

import {
  useEffect,
  useState
} from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  getProducts
} from "../services/api";

import CustomNavbar from "../components/Navbar";

import { useDispatch } from "react-redux";

import {
  addToCart
} from "../redux/cartSlice";

function Shop() {

  const dispatch = useDispatch();

  const location = useLocation();

  const navigate = useNavigate();

  const query =
    new URLSearchParams(location.search);

  const category =
    query.get("category");

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  // ================= LOAD PRODUCTS =================

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const res =
          await getProducts();

        setProducts(
          res.data || []
        );

      }

      catch (error) {

        console.log(error);

      }

      finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

  // ================= FILTER PRODUCTS =================

  const filteredProducts =
    products.filter((p) => {

      const matchSearch =
        p?.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchCategory =
        category
          ? p?.category
              ?.toLowerCase() ===
            category.toLowerCase()
          : true;

      return (
        matchSearch &&
        matchCategory
      );

    });

  // ================= ADD TO CART =================

  const handleAddToCart =
    (product) => {

      if (!user) {

        alert(
          "Please Login First 🔐"
        );

        navigate("/login");

        return;

      }

      dispatch(addToCart(product));

      alert(
        "Product Added To Cart 🛒"
      );

    };

  return (

    <>

      <CustomNavbar />

      {/* HERO SECTION */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#0f172a,#111827)",
          padding: "70px 0",
          color: "white"
        }}
      >

        <Container>

          <div className="text-center">

            <Badge
              bg="warning"
              text="dark"
              className="px-4 py-2 mb-4 rounded-pill fs-6"
            >

              🐾 Premium Pet Store

            </Badge>

            <h1
              className="fw-bold"
              style={{
                fontSize: "55px"
              }}
            >

              Shop Best Products
              For Your Pets ❤️

            </h1>

            <p
              className="mt-3 text-light"
              style={{
                maxWidth: "700px",
                margin: "auto"
              }}
            >

              Buy premium pet food,
              toys, medicines,
              accessories and
              healthcare products.

            </p>

          </div>

        </Container>

      </div>

      {/* MAIN SECTION */}

      <Container className="py-5">

        {/* SEARCH */}

        <Row className="mb-4">

          <Col lg={8} className="mx-auto">

            <Form.Control
              type="text"
              placeholder="🔍 Search products..."
              className="p-3 rounded-pill shadow border-0"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </Col>

        </Row>

        {/* CATEGORY BUTTONS */}

        <div className="d-flex justify-content-center gap-3 flex-wrap mb-5">

          <Button
            variant={
              category === "dog"
                ? "warning"
                : "outline-warning"
            }
            className="rounded-pill px-4 fw-bold"
            onClick={() =>
              navigate(
                "/shop?category=dog"
              )
            }
          >

            🐶 Dog

          </Button>

          <Button
            variant={
              category === "cat"
                ? "dark"
                : "outline-dark"
            }
            className="rounded-pill px-4 fw-bold"
            onClick={() =>
              navigate(
                "/shop?category=cat"
              )
            }
          >

            🐱 Cat

          </Button>

          <Button
            variant={
              category === "medicine"
                ? "success"
                : "outline-success"
            }
            className="rounded-pill px-4 fw-bold"
            onClick={() =>
              navigate(
                "/shop?category=medicine"
              )
            }
          >

            💊 Medicine

          </Button>

          <Button
            variant="secondary"
            className="rounded-pill px-4 fw-bold"
            onClick={() =>
              navigate("/shop")
            }
          >

            All Products

          </Button>

        </div>

        {/* PRODUCTS */}

        <Row>

          {loading ? (

            <h3 className="text-center text-muted">

              Loading Products...

            </h3>

          ) : filteredProducts.length > 0 ? (

            filteredProducts.map((p) => (

              <Col
                lg={3}
                md={6}
                sm={12}
                key={p._id}
                className="mb-4"
              >

                <Card
                  className="border-0 shadow-lg rounded-5 overflow-hidden h-100"
                  style={{
                    transition:
                      "0.3s"
                  }}
                >

                  {/* IMAGE */}

                  <div
                    style={{
                      overflow:
                        "hidden"
                    }}
                  >

                    <Card.Img
                      variant="top"
                      src={p.image}
                      style={{
                        height:
                          "250px",
                        objectFit:
                          "cover"
                      }}
                    />

                  </div>

                  {/* BODY */}

                  <Card.Body className="text-center d-flex flex-column">

                    <Badge
                      bg="light"
                      text="dark"
                      className="mb-3 text-capitalize mx-auto px-3 py-2"
                    >

                      {p.category}

                    </Badge>

                    <h5 className="fw-bold">

                      {p.name}

                    </h5>

                    <p className="text-muted small">

                      {
                        p.description
                      }

                    </p>

                    <h3 className="text-warning fw-bold mt-2">

                      ₹{p.price}

                    </h3>

                    <p className="mb-3">

                      Stock :

                      <span className="fw-bold ms-2">

                        {p.stock}

                      </span>

                    </p>

                    <Button
                      className="mt-auto rounded-pill fw-bold py-2 border-0"
                      style={{
                        background:
                          "linear-gradient(90deg,#facc15,#f59e0b)",
                        color:
                          "black"
                      }}
                      onClick={() =>
                        handleAddToCart(
                          p
                        )
                      }
                    >

                      🛒 Add To Cart

                    </Button>

                  </Card.Body>

                </Card>

              </Col>

            ))

          ) : (

            <div className="text-center py-5">

              <img
                src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
                alt=""
                width="140"
                className="mb-4"
              />

              <h3 className="fw-bold text-muted">

                No Products Found 😢

              </h3>

              <p className="text-muted">

                Try another category
                or search keyword

              </p>

            </div>

          )}

        </Row>

      </Container>

    </>

  );

}

export default Shop;