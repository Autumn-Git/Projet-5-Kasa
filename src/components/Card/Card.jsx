import "./Card.scss";
import locationList from "../../data/locationList.json";

const Card = () => {
  return (
    <div className="cards">
      {locationList.map((location) => (
        <a className="cards-a">
          <article className="card" key={location.id}>
            <img
              className="card-img"
              src={location.cover}
              alt={location.title}
            />
            <div className="card-content">
              <h2 className="card-content-title">{location.title}</h2>
              <p className="card-content-text">location</p>
            </div>
          </article>
        </a>
      ))}
    </div>
  );
};

export default Card;
