import React from 'react'
import './Card.css'

import '@fortawesome/fontawesome-free/css/all.min.css';


const Card = ({ title, year, certificate, duration, poster, rating, cast, hasLiked, handleLike }) => {
    return (
        <>


            <div className="card">
                <button id='fav' className='heart' onClick={handleLike}
                    aria-label={hasLiked ? 'Unlike movie' : 'Like movie'}
                >
                    {hasLiked ? "❤️" : "🤍"}
                </button>
                <div className="poster"><img src={poster} alt="Location Unknown" /></div>
                <div className="details">
                    <h1>{title}</h1>
                    <h2>{year} • {certificate} • {duration}</h2>
                    <div className="rating">

                        <span>{rating}/5</span>
                    </div>
                    <div className="tags">
                        <span className="tag">Italian</span>
                        <span className="tag">Drama</span>
                        <span className="tag">Indie</span>
                    </div>
                    <p className="desc">
                        Marco, a disillusioned backpacker in his late 20s, embarks on a solitary journey in search for meaning.
                    </p>
                    <div className="cast">
                        <h3>Cast</h3>
                        <ul>
                            {cast.map((cast) => {
                                return <li><img src={cast.image} alt={cast.name} title={cast.name} /></li>
                            })}
                        </ul>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Card;