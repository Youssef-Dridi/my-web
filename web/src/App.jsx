import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

function App() {
  const firstName = "John"; // بدّلها باسمك وإلا خاليّة ""

  return (
    <div className="container mt-5">
      <Card style={{ width: "22rem", margin: "0 auto" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h3>Hello, {firstName ? firstName : "there!"}</h3>

        {firstName && (
          <img
            src="https://via.placeholder.com/150"
            alt="greeting"
            style={{ marginTop: "10px" }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
