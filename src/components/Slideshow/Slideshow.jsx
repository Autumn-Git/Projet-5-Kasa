import "./Slideshow.scss";
import { useState } from "react";
import arrowRight from "../../assets/arrowRight.png";
import arrowLeft from "../../assets/arrowLeft.png";

function Slideshow({ title, pictures }) {
    const [countPicture, setCountPicture] = useState(0);

    const previousPicture = () => {
        if (countPicture === 0) {
            setCountPicture(pictures.length - 1);
        } else {
            setCountPicture(countPicture - 1);
        }
    };

    const nextPicture = () => {
        if (countPicture === pictures.length - 1) {
            setCountPicture(0);
        } else {
            setCountPicture(countPicture + 1);
        }
    };

    return (
        <div className="slider">
            <div className="slider-images">
                <img
                    className="slider-img"
                    src={pictures[countPicture]}
                    alt={title}
                />
            </div>

            <div
                className={
                    pictures.length > 1 ? "slider-show" : "slider-show hide"
                }
            >
                <div className="slider-compteur">
                    <p>
                        {countPicture + 1}/{pictures.length}
                    </p>
                </div>

                <div className="slider-button">
                    <button
                        onClick={previousPicture}
                        className="slider-button-previous"
                        aria-label="précédent"
                    >
                        <img src={arrowLeft} alt=""/>
                    </button>

                    <button
                        onClick={nextPicture}
                        className="slider-button-next"
                        aria-label="suivant"
                    >
                        <img src={arrowRight} alt=""/>
                    </button>
                </div>
            </div>
        </div>
    );
}
export default Slideshow;
