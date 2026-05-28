import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { Container, Row, Col, Button } from "react-bootstrap";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {

    getProducts().then((res) => {

      const found = res.data.find(
        (item) => item._id === id
      );

      setProduct(found);
    });

  }, [id]);

  if (!product) return <h1>Loading...</h1>;

  return (
    <Container className="py-5">

      <Row className="align-items-center">

        <Col lg={6}>
          <img
            src={product.image}
            className="img-fluid rounded-5 shadow"
          />
        </Col>

        <Col lg={6}>

          <h1 className="fw-bold">
            {product.name}
          </h1>

          <h2 className="text-warning mt-3">
            ₹{product.price}
          </h2>

          <p className="mt-4 text-muted">
            {product.description}
          </p>

          <Button
            variant="warning"
            size="lg"
            className="rounded-pill px-5 mt-3"
          >
            Add To Cart
          </Button>

        </Col>

      </Row>

    </Container>
  );
}

export default ProductDetails;