import "./Card.scss";
import { Link } from "react-router";

function Card({ id, title, cover }) {
  return (
    <Link to={`/housing/${id}`} className="cards-a">
      <article className="card">
        <img className="card-img" src={cover} alt={title} />
        <h2 className="card-content">{title}</h2>
      </article>
    </Link>
  );
}

export default Card;
