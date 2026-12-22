import "./Slideshow.scss";
import { useState } from "react";
import arrowRight from "../../assets/arrowRight.png";
import arrowLeft from "../../assets/arrowLeft.png";

function Slideshow({ title, pictures }) {
  const [countPicture, setCountPicture] = useState(0);

  return (
    <div className="slider">
      <div className="slider-images">
        <img className="slider-img" src={pictures[countPicture]} alt={title} />
      </div>

      <div className={pictures.length > 1 ? "slider-show" : "slider-show hide"}>
        <div className="slider-compteur">
          <p>
            {countPicture + 1}/{pictures.length}
          </p>
        </div>

        
        <div className="slider-button">
          <button
            onClick={() =>
              setCountPicture(
                (countPicture - 1 + pictures.length) % pictures.length,
              )
            }
            className="slider-button-previous"
            aria-label="précédent"
          >
            <img src={arrowLeft} />
          </button>

          <button
            onClick={() =>
              setCountPicture((countPicture + 1) % pictures.length)
            }
            className="slider-button-next"
            aria-label="suivant"
          >
            <img src={arrowRight}/>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Slideshow;
