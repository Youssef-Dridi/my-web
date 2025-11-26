import product from "./product";
import { Card } from "react-bootstrap";

function Image() {
  return (
    <Card.Img
      variant="top"
      src={product.image}
      alt={product.name}
      style={{ height: "200px", objectFit: "cover" }}
    />
  );
}

export default Image;
