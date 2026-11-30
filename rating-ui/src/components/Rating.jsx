import { useState } from "react";
import Star from "./Star";
import Modal from "./Modal";
import Button from "./Button";

const Rating = () => {
    const [ratedStar, setRating] = useState(0);
    const [hoveredStar, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const stars = Array.from(
        { length: 5 },
        (_, i) => i + 1,
    )

    const isDisabled = ratedStar === 0;
    const isRated = ratedStar > 0;

    const closeModal = () => setSubmitted(false);

    const feedbackMessages = [
        'Terrible',
        'Poor',
        'Fair',
        'Good',
        'Excelent'
    ]

    return (
        <div className="rating-container">
            <h2>Rate your experience</h2>
            <div className='stars'>
                {
                    stars.map((star) => (
                        <Star
                            key={star}
                            star={star}
                            rating={ratedStar}
                            hover={hoveredStar}
                            ratingClick={() => setRating(star)}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                        />
                    ))
                }
            </div>
            {
                isRated && <p className="feedback">
                    { feedbackMessages[ratedStar - 1] }
                </p>
            }

            <Button
                className='submit-btn'
                disabled={isDisabled}
                onClick={() => setSubmitted(true)}
            >
                Submit
            </Button>

            {
                submitted && <Modal rating={ratedStar} onClose={closeModal} />
            }
        </div>
    )
  }

export default Rating;