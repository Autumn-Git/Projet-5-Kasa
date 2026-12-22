import './Rating.scss'
import starGrey from '../../assets/Rating/starGrey.png'
import starRed from '../../assets/Rating/starRed.png'


function Rating ({rating}) {

    const ratingNumber = parseInt(rating)

    return(
        <div className='rating'>
            {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>
                    {index < ratingNumber ? (
                        <img src={starRed} alt='Etoile rouge' className='rating-img'/> 
                    ) : (<img src={starGrey} alt='Etoile gris' className='rating-img'/>
                    )}
                </span>
            ))}
        </div>
    )
}

export default Rating