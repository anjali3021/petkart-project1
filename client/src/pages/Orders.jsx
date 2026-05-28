import { useEffect, useState } from "react";
import { Container, Card, Badge } from "react-bootstrap";
import { getOrders } from "../services/api";
import CustomNavbar from "../components/Navbar";
import { motion } from "framer-motion";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getOrders();
    setOrders(res.data);
  };

  return (
    <>
      <CustomNavbar />

      <Container className="mt-4">

        <h2 className="text-center mb-4">
          📦 My Orders
        </h2>

        {orders.map(order => (

          <motion.div
            key={order._id}
            whileHover={{ scale: 1.02 }}
          >

            <Card className="p-3 mb-3 shadow">

              <h5>Order ID: {order._id}</h5>

              <p><strong>Amount:</strong> ₹{order.totalAmount}</p>
              <p><strong>Address:</strong> {order.address}</p>
              <p><strong>Phone:</strong> {order.phone}</p>

              <p>
                <strong>Status:</strong>{" "}
                <Badge
                  bg={
                    order.status === "Delivered"
                      ? "success"
                      : "warning"
                  }
                >
                  {order.status}
                </Badge>
              </p>

            </Card>

          </motion.div>

        ))}

      </Container>
    </>
  );
}

export default Orders;