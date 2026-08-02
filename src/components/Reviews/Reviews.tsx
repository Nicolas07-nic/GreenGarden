import "./Reviews.css";
import ReviewCard from "./ReviewCard";
import { reviews } from "../../data/reviews";

function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <h2>What Our Customers Say</h2>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              image={review.image}
              name={review.name}
              position={review.position}
              review={review.review}
              rating={review.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
