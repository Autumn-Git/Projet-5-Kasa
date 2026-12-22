import "./Banner.scss";

function Banner ({ title, image, shadow = true }) {
  return (
    <div
      className="banner"
      style={{
        backgroundImage: shadow
          ? `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${image})`
          : `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url(${image})`,
      }}
    >
      <h1 className="banner-title">{title}</h1>
    </div>
  );
};

export default Banner;


// className={
//             isOpen ? "collapse-button-arrow active" : "collapse-button-arrow"
//           }