import "./LocationDetail.scss";
import SlideShow from "../../components/SlideShow/Slideshow";
import locationList from "../../data/locationList.json";

function LocationDetail() {
  const location = locationList[0];

  return (
    <main className="main">
      <div>
        <section className="slider-location-detail">
          <SlideShow
            key={location.id}
            pictures={location.pictures}
          />
        </section>
      </div>
    </main>
  );
}

export default LocationDetail;
