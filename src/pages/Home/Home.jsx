import paysageMerFalaise from "../../assets/photoPaysage/paysage_mer_falaise.png";
import Banner from "../../components/Banner/Banner";
import "./Home.scss";

// import paysage_montagne from '../../assets/photoPaysage/paysage_montagne.png'

function Home() {
  return (
    <main>
      <Banner
        title="Chez vous, partout et ailleurs"
        image={paysageMerFalaise}
      />
    </main>
  );
}

export default Home;
