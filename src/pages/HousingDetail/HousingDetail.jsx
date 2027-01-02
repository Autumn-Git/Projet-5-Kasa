import "./HousingDetail.scss";
import Slideshow from "../../components/Slideshow/Slideshow";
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
    <main className="housing-detail">
      <section className="housing-detail-slider">
        <Slideshow key={housing.id} pictures={housing.pictures} title={housing.title}/>
      </section>

      <div className="housing-detail-gap">
      <div className="housing-detail-info">
        <div className="housing-detail-left">
          <section className="housing-detail-header">
            <h1 className="housing-detail-header-title">{housing.title}</h1>
            <p className="housing-detail-header-text">
              <strong>{housing.location}</strong>
            </p>
          </section>

          <div className="section-tags">
            <Tags key={housing.id} tags={housing.tags} className="cards" />
          </div>
        </div>

        <div className="housing-detail-right">
          <div className="section-host">
            <Host 
            host={housing.host} />
          </div>

          <div className="section-rating">
            <Rating rating={housing.rating} />
          </div>
        </div>
      </div>

      <section className="housing-detail-collapses">
          <Collapse 
          title="Description">
            <p>{housing.description}</p>
        </Collapse>

        <Collapse 
        title="Équipements">
           <ul>
             {housing.equipments.map((equipment) => (
               <li key={equipment}>{equipment}</li>
             ))}
           </ul>
        </Collapse>
      </section>
      </div>
    
    </main>
  );
}


export default HousingDetail;
