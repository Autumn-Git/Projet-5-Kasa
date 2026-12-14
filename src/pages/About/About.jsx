import paysageMontagne from "../../assets/photoPaysage/paysageMontagne.png";
import Banner from "../../components/Banner/Banner";
import "./About.scss";

function About() {
  return (
    <div className="about">
      <Banner
        image={paysageMontagne}
        shadow={false}
      />
    </div>
  );
}

export default About;