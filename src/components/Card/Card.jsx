import "./Card.scss";
import { Link } from 'react-router'




function Card ({id, title, cover}) {
  return (
        <Link 
        to={`/housing/${id}`} 
        className="cards-a" 
        >
          <article className="card">
            <img
              className="card-img"
              src={cover}
              alt={title}
            />
            <div className="card-content">
              <h2 className="card-content-title">{title}</h2>
            </div>
          </article>
          </Link>
  );
};

export default Card;