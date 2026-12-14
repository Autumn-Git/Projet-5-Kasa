import paysageMerFalaise from "../../assets/photoPaysage/paysageMerFalaise.png";
import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";

import "./Home.scss";

// import paysage_montagne from '../../assets/photoPaysage/paysage_montagne.png'

function Home() {
  return (
    <main className="main">
      <Banner
        title="Chez vous, partout et ailleurs"
        image={paysageMerFalaise}
      />
      <Card
        title="Chez vous, partout et ailleurs"
        image={paysageMerFalaise}
      />
    </main>
  );
}

export default Home;
