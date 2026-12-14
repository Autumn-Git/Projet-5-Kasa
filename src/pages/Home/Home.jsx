import paysageMerFalaise from "../../assets/photoPaysage/paysageMerFalaise.png";
import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";
import locationList from "../../data/locationList.json";

import "./Home.scss";

// import paysage_montagne from '../../assets/photoPaysage/paysage_montagne.png'

function Home() {
  return (
    <main className="main">
      <Banner
        title="Chez vous, partout et ailleurs"
        image={paysageMerFalaise}
      />
    <section className="cards">
      {locationList.map((location) => (
        <Card 
        key={location.id} 
        id={location.id} 
        title={location.title} 
        cover={location.cover} 
        className="cards"/>
      ))}
    </section>
    </main>
  );
}

export default Home;
