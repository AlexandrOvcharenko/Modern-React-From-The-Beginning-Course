const Star = ({
    star, rating, hover, color, ratingClick, onMouseEnter, onMouseLeave
}) => {
    const getStarClassName = (starToStyle) => {
        const isHoveredStarExist = hover > 0;
        const biggestHighlightedStar = isHoveredStarExist ? hover : rating;
        const isActive = biggestHighlightedStar >= starToStyle;

        return isActive ? 'star active' : 'star';
    };

    return (
        <span
            onClick={ratingClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={getStarClassName(star)}
        >
            {'\u2605'}
        </span>
    )
}

export default Star;