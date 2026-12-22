import "./HousingDetail.scss";
import Slideshow from "../../components/SlideShow/Slideshow";
import Tags from "../../components/Tags/Tags";
import Collapse from "../../components/Collapse/Collapse";
import Rating from "../../components/Rating/Rating";
import Host from "../../components/Host/Host";
import housingList from "../../data/housingList.json";
import { useParams, Navigate } from "react-router";

function HousingDetail() {
  const { id } = useParams();

  const housing = housingList.find((housing) => housing.id === id);

  if (!housing) {
    return <Navigate to="/error" replace />;
  }
  return (
    <main className="main">
      <section className="HousingDetail-slider">
        <Slideshow key={housing.id} pictures={housing.pictures} />
      </section>

      <div className="row">
        <div className="left">
          <section className="HousingDetail-header">
            <h1 className="HousingDetail-header-title">{housing.title}</h1>
            <p className="HousingDetail-header-text">
              <strong>{housing.location}</strong>
            </p>
          </section>

          <div className="section-tags">
            <Tags key={housing.id} tags={housing.tags} className="cards" />
          </div>
        </div>

        <div className="right">
          <div className="section-host">
            <Host host={housing.host} />
          </div>

          <div className="section-rating">
            <Rating rating={housing.rating} />
          </div>
        </div>
      </div>

      <section className="row">
        <Collapse title="Description" content={housing.description} />

        <Collapse title="Équipements" content={housing.equipments} />
      </section>
    </main>
  );
}

export default HousingDetail;
