import "./Banner.scss";

function Banner({ title, image, shadow = true }) {
  return (
    <div className={shadow ? "banner banner--dark" : "banner banner--light"}>
      <img className="banner-img" src={image} alt="photo d'un paysage" />
      {title && <h1 className="banner-title">{title}</h1>}
    </div>
  );
}

export default Banner;
