import "./Reviews.css";

type ReviewCardProps = {
  image: string;
  name: string;
  position: string;
  review: string;
  rating: number;
};

function ReviewCard({
  image,
  name,
  position,
  review,
  rating,
}: ReviewCardProps) {
  return (
    <div className="review-card">
      <img className="review-image" src={image} alt={name} />

      <h3>{name}</h3>

      <span className="review-position">{position}</span>

      <p>{review}</p>

      <div className="review-rating">⭐ {rating}</div>
    </div>
  );
}

export default ReviewCard;
