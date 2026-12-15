import "./SlideShow.scss";
import { useState } from "react";
import arrowRight from "../../assets/arrowRight.png";
import arrowLeft from "../../assets/arrowLeft.png";


function SlideShow({title, pictures}) {
  const [count, setCount] = useState(0);
  
  return (
    <div className="slider">
        <div className="slider-imgages">
            <img
              className="slider-img"
              src={pictures[count]}
              alt={title}
            />
          </div>

        <button 
        onClick={() => setCount(count - 1)}
        className="slider-button-previous"
        >
            <img src={arrowLeft} alt="précédent"/>
            Précédent
        </button>

        <button 
        onClick={() => setCount(count + 1)}
        className="slider-button-next"
        >
            <img src={arrowRight} alt="suivant"/>
            Suivant
        </button>
    </div>

  );
}
export default SlideShow;
