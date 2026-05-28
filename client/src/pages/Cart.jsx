import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart
} from "../redux/cartSlice";

import {
  Container,
  Row,
  Col,
  Button,
  Card
} from "react-bootstrap";

import {
  useNavigate
} from "react-router-dom";

import CustomNavbar from "../components/Navbar";

function Cart() {

  const navigate = useNavigate();

  const { items } =
    useSelector(state => state.cart);

  const dispatch = useDispatch();

  // TOTAL PRICE

  const total =
    items.reduce(
      (acc, item) =>
        acc + item.price * item.quantity,
      0
    );

  // DELIVERY

  const delivery = 50;

  // GRAND TOTAL

  const grandTotal =
    total + delivery;

  return (

    <>

      <CustomNavbar />

      <Container className="py-5">

        {/* TITLE */}

        <div className="text-center mb-5">

          <h1 className="fw-bold">

            🛒 Your Shopping Cart

          </h1>

          <p className="text-muted">

            Review your products before checkout

          </p>

        </div>

        {/* EMPTY CART */}

        {items.length === 0 ? (

          <div className="text-center py-5">

            <img
              src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
              alt=""
              style={{
                width: "180px"
              }}
            />

            <h3 className="mt-4 fw-bold">

              Your Cart is Empty 😢

            </h3>

            <Button
              variant="warning"
              className="mt-4 rounded-pill px-5 fw-bold"
              onClick={() => navigate("/shop")}
            >

              Continue Shopping

            </Button>

          </div>

        ) : (

          <Row>

            {/* LEFT SIDE */}

            <Col lg={8}>

              {items.map(item => (

                <Card
                  key={item._id}
                  className="mb-4 border-0 shadow-lg rounded-4 overflow-hidden"
                >

                  <Row className="align-items-center g-0">

                    {/* IMAGE */}

                    <Col md={4}>

                      <img
                        src={item.image}
                        alt=""
                        className="img-fluid w-100 cart-img"
                        style={{
                          height: "220px",
                          objectFit: "cover"
                        }}
                      />

                    </Col>

                    {/* DETAILS */}

                    <Col md={8}>

                      <div className="p-4">

                        <div className="d-flex justify-content-between align-items-start">

                          <div>

                            <h3 className="fw-bold">

                              {item.name}

                            </h3>

                            <p className="text-muted">

                              Premium Pet Product

                            </p>

                            <h4 className="text-warning fw-bold">

                              ₹{item.price}

                            </h4>

                          </div>

                          <Button
                            variant="danger"
                            className="rounded-pill"
                            onClick={() =>
                              dispatch(
                                removeFromCart(item._id)
                              )
                            }
                          >

                            Remove

                          </Button>

                        </div>

                        {/* QUANTITY */}

                        <div className="d-flex align-items-center gap-3 mt-4">

                          <Button
                            variant="dark"
                            className="rounded-circle fw-bold"
                            style={{
                              width: "40px",
                              height: "40px"
                            }}
                            onClick={() =>
                              dispatch(
                                decreaseQty(item._id)
                              )
                            }
                          >

                            -

                          </Button>

                          <span className="fw-bold fs-5">

                            {item.quantity}

                          </span>

                          <Button
                            variant="dark"
                            className="rounded-circle fw-bold"
                            style={{
                              width: "40px",
                              height: "40px"
                            }}
                            onClick={() =>
                              dispatch(
                                increaseQty(item._id)
                              )
                            }
                          >

                            +

                          </Button>

                        </div>

                        {/* SUBTOTAL */}

                        <div className="mt-4">

                          <h5 className="fw-bold text-success">

                            Subtotal:
                            ₹{item.price * item.quantity}

                          </h5>

                        </div>

                      </div>

                    </Col>

                  </Row>

                </Card>

              ))}

            </Col>

            {/* RIGHT SIDE */}

            <Col lg={4}>

              <Card className="shadow-lg border-0 rounded-4 p-4 sticky-top">

                <h3 className="fw-bold mb-4">

                  📦 Order Summary

                </h3>

                {/* ITEMS */}

                <div className="d-flex justify-content-between mb-3">

                  <span>
                    Total Items
                  </span>

                  <span className="fw-bold">

                    {items.length}

                  </span>

                </div>

                {/* PRICE */}

                <div className="d-flex justify-content-between mb-3">

                  <span>
                    Products Total
                  </span>

                  <span className="fw-bold">

                    ₹{total}

                  </span>

                </div>

                {/* DELIVERY */}

                <div className="d-flex justify-content-between mb-3">

                  <span>
                    Delivery Charges
                  </span>

                  <span className="text-success fw-bold">

                    ₹{delivery}

                  </span>

                </div>

                <hr />

                {/* GRAND TOTAL */}

                <div className="d-flex justify-content-between mb-4">

                  <span className="fw-bold fs-5">

                    Grand Total

                  </span>

                  <span className="fw-bold fs-4 text-warning">

                    ₹{grandTotal}

                  </span>

                </div>

                {/* CHECKOUT */}

                <Button
                  variant="warning"
                  size="lg"
                  className="w-100 rounded-pill fw-bold py-3 shadow"
                  onClick={() =>
                    navigate("/checkout")
                  }
                >

                  Proceed To Checkout

                </Button>

                {/* CLEAR CART */}

                <Button
                  variant="outline-danger"
                  className="w-100 rounded-pill fw-bold mt-3 py-2"
                  onClick={() =>
                    dispatch(clearCart())
                  }
                >

                  Clear Cart

                </Button>

              </Card>

            </Col>

          </Row>

        )}

      </Container>

    </>

  );

}

export default Cart;