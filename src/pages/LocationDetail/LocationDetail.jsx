import "./LocationDetail.scss";
import SlideShow from "../../components/SlideShow/Slideshow";
import Tags from "../../components/Tags/Tags";
import Collapse from "../../components/Collapse/Collapse";
import Rating from "../../components/Rating/Rating";
import Host from "../../components/Host/Host";
import locationList from "../../data/locationList.json";
import { useParams } from "react-router";
import { Navigate } from "react-router"



function LocationDetail() {
    const { id } = useParams()

  const location = locationList.find(
    (location) => location.id === id 
  )

  if (!location) {
  return <Navigate to="*" replace />
}
  return (
    <main className="main">

            <section className="locationDetail-slider">
          <SlideShow
            key={location.id}
            pictures={location.pictures}
          />
        </section>

    <div className="row">
        <div className="left">
        <section
        className="locationDetail-header"
        >
            <h1 className="locationDetail-header-title">
                {location.title}
            </h1>
            <strong>
                <p className="locationDetail-header-text">
                    {location.location}
                </p>
            </strong>
        </section>

    

        <div className="section-tags">
        <Tags 
        key={location.id} 
        tags={location.tags} 
        className="cards"/>
        </div>
        </div>
        

        <div className="right">
            <div className="section-host">
            <Host 
        host={location.host}/>
        </div>
        
        <div className="section-rating">
             <Rating
            rating={location.rating}
        />
        </div>
       

        </div>
        
        
      </div>


              <section className="about-collapse">
        <Collapse 
        title="Description"
        content={location.description} 
        />

        <Collapse 
        title="Équipements"
        content={location.equipments} 
        />
        
    </section> 

    </main>
    
  );
}

export default LocationDetail;
