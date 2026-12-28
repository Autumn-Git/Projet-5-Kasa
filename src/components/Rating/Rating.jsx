import "./Rating.scss";
import starGrey from "../../assets/Rating/starGrey.png";
import starRed from "../../assets/Rating/starRed.png";

function Rating({ rating }) {
    const ratingNumber = parseInt(rating);
    const ratingList = [];
    

    for (let i = 0; i < 5; i++) {

        const positionRatingNumber = (i<ratingNumber)
        
        ratingList.push(
            <div key={i}>
                <span>
                    <img
                        src={positionRatingNumber ? (starRed) : (starGrey)}
                        alt={positionRatingNumber ? "Etoile rouge" : "Etoile grise"}
                        className="rating-img"
                    />
                </span>
            </div>
        );
      }
    

    return <div className="rating">{ratingList}</div>;
  }

export default Rating;

