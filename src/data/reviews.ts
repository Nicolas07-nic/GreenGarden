import type { Review } from "../types/review";

import person1 from "../assets/reviews/person1.jpg";
import person2 from "../assets/reviews/person2.jpg";
import person3 from "../assets/reviews/person3.jpg";
import person4 from "../assets/reviews/person4.jpg";

export const reviews: Review[] = [
  {
    id: 1,
    name: "Emma Johnson",
    position: "Plant Lover",
    review:
      "Amazing quality plants! Everything arrived healthy and beautifully packed.",
    image: person1,
    rating: 5,
  },
  {
    id: 2,
    name: "Lucas Smith",
    position: "Interior Designer",
    review:
      "The Monstera completely transformed my living room. Highly recommended!",
    image: person2,
    rating: 5,
  },
  {
    id: 3,
    name: "Sophia Brown",
    position: "Customer",
    review:
        "Fast delivery and excellent customer service. I will definitely order again.",
    image: person3,
    rating: 4.8,
  },
{
    id: 4,
    name: "Daniel Wilson",
    position: "Home Decor Enthusiast",
    review:
      "Beautiful plants and affordable prices. My apartment feels alive now.",
    image: person4,
    rating: 5,
},
];