import paysageMerFalaise from "../../assets/photoPaysage/paysageMerFalaise.png";
import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";
import housingList from "../../data/housingList.json";

import "./Home.scss";

function Home() {
  return (
    <main className="home">
      <Banner
        title="Chez vous, partout et ailleurs"
        image={paysageMerFalaise}
      />
      
      <section className="cards">
        {housingList.map((housing) => (
          <Card
            key={housing.id}
            id={housing.id}
            title={housing.title}
            cover={housing.cover}
            className="cards"
          />
        ))}
      </section>
    </main>
  );
}

export default Home;
