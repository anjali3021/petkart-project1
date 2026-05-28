import { useState } from "react";

import {
  Container,
  Form,
  Button,
  Card
} from "react-bootstrap";

import {
  useSelector,
  useDispatch
} from "react-redux";

import { useNavigate } from "react-router-dom";

import { clearCart } from "../redux/cartSlice";

import { placeOrder } from "../services/api";

import CustomNavbar from "../components/Navbar";

function Checkout() {

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { items } =
    useSelector(state => state.cart);

  const [address, setAddress] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const total =
    items.reduce(
      (acc, item) =>
        acc + item.price * item.quantity,
      0
    );

  // PLACE ORDER

  const handleOrder =
    async () => {

      if (!address || !phone) {

        alert("Fill all details");

        return;
      }

      try {

        const orderData = {

          items: items.map(item => ({

            productId: item._id,
            name: item.name,
            image: item.image,
            price: item.price,
            quantity: item.quantity

          })),

          totalAmount: total,

          address,

          phone

        };

        await placeOrder(orderData);

        dispatch(clearCart());

        alert("Order Placed Successfully ✅");

        navigate("/orders");

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <>

      <CustomNavbar />

      <Container
        className="py-5"
        style={{ maxWidth: "700px" }}
      >

        <Card className="p-4 shadow border-0 rounded-4">

          <h2 className="fw-bold mb-4">
            🏠 Delivery Details
          </h2>

          <Form>

            <Form.Group className="mb-4">

              <Form.Label>
                Address
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={4}
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />

            </Form.Group>

            <Form.Group className="mb-4">

              <Form.Label>
                Phone Number
              </Form.Label>

              <Form.Control
                type="text"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />

            </Form.Group>

            <h4 className="mb-4">
              Total: ₹{total}
            </h4>

            <Button
              variant="warning"
              className="w-100 py-3 fw-bold rounded-pill"
              onClick={handleOrder}
            >
              Place Order 🛍
            </Button>

          </Form>

        </Card>

      </Container>

    </>

  );
}

export default Checkout;