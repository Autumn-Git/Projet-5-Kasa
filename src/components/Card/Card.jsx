import "./Card.scss";
import { Link } from 'react-router'




const Card = ({id, title, cover}) => {
  return (
        <Link 
        to={`/location/${id}`} 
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
              <p className="card-content-text">location</p>
            </div>
          </article>
          </Link>
  );
};

export default Card;