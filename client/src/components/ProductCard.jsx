import { Card, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <Card className="shadow-lg border-0 rounded-4 h-100 hover">
      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <Card.Body className="text-center">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="text-success fw-bold">
          ₹{product.price}
        </Card.Text>

        <Button
          variant="warning"
          className="w-100"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;