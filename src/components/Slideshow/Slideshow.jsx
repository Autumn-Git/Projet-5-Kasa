import "./Slideshow.scss";
import { useState } from "react";
import arrowRight from "../../assets/arrowRight.png";
import arrowLeft from "../../assets/arrowLeft.png";


function SlideShow({title, pictures}) {
  const [countPicture, setCountPicture] = useState(0);
  
  return (
    <div className="slider">
        <div className="slider-images">
            <img
              className="slider-img"
              src={pictures[countPicture]}
              alt={title}
            />
          </div>

        <div className={pictures.length !== 0 ? "slider-show" : "slider-show hide"}>
          <div className="slider-compteur">
            <p>
                {countPicture + 1}/{pictures.length}
            </p>
          </div>

        <button 
        onClick={() => setCountPicture((countPicture - 1 + pictures.length) % pictures.length)}
        className="slider-button"
        >
            <img 
            src={arrowLeft} 
            alt="précédent"
            className="slider-button-previous"
            aria-label="précédent"
            />
        </button>

        <button 
        onClick={() => setCountPicture((countPicture + 1) % pictures.length)}
        className="slider-button"
        >
            <img 
            src={arrowRight} 
            alt="suivant"
            className="slider-button-next"
            aria-label="suivant"
            />
        </button>
    </div>
    </div>

  );
}
export default SlideShow;
