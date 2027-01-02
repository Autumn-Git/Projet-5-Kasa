import paysageMontagne from "../../assets/photoPaysage/paysageMontagne.png";
import Banner from "../../components/Banner/Banner";
import Collapse from "../../components/Collapse/Collapse";
import aboutCollapse from "../../data/aboutCollapse.json";
import "./About.scss";

function About() {
  return (
    <main className="about">
      <Banner image={paysageMontagne} shadow={false} />

      <section className="about-collapse">
        {aboutCollapse.map((collapse) => (
          <Collapse
            key={collapse.title}
            title={collapse.title}
          >
            <p>{collapse.content}</p>
          </Collapse>
        ))}
      </section>
    </main>
  );
}

export default About;
