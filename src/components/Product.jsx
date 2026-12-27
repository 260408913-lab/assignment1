import Card from "./Card.jsx";

export default function Product({ title, price }) {
  return (
    <Card>
      <h3>{title}</h3>
      <p>${price}</p>
    </Card>
  );
}