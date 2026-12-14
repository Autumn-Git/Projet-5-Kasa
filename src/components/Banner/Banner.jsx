import "./Banner.scss";

const Banner = ({ title, image, shadow = true }) => {
  return (
    <div
      className="banner"
      style={{
        backgroundImage: shadow
          ? `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${image})`
          : `url(${image})`,
      }}
    >
      <h1 className="banner-title">{title}</h1>
    </div>
  );
};

export default Banner;