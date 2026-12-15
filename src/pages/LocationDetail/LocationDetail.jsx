import "./LocationDetail.scss";
import SlideShow from "../../components/SlideShow/SlideShow";
import locationList from "../../data/locationList.json";

function LocationDetail() {
  const location = locationList[0];

  return (
    <main className="main">
      <div>
        <h1>Bienvenue sur les locations</h1>
        <section className="slider">
          <SlideShow
            key={location.id}
            pictures={location.pictures}
            className="jsp"
          />
        </section>
      </div>
    </main>
  );
}

export default LocationDetail;
