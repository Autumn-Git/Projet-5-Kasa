import paysageMontagne from "../../assets/photoPaysage/paysage_montagne.png";
import Banner from "../../components/Banner/Banner";
import "./About.scss";

function About() {
  return (
    <div className="about">
      <Banner
        title=""
        image={paysageMontagne}
        shadow={false}
      />
    </div>
  );
}

export default About;