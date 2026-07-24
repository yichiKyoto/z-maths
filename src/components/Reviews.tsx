interface Review {
  text: string;
  author?: string;
}

// Default reviews shown until live Google reviews are wired up via the
// Places API (see the fetchGoogleReviews helper below for that step).
const DEFAULT_REVIEWS: Review[] = [
  {
    text: "Makes concepts easy to understand and structures his lessons very well.",
  },
  {
    text: "Ethan has been very helpful for my son's Year 11 extension maths. He understands the subject material thoroughly and coaches him well.",
  },
];

export default function Reviews() {
  const reviews = DEFAULT_REVIEWS;

  return (
    <section id="reviews" className="section reviews">
      <h2 className="section__heading">What students say</h2>

      <div className="reviews__row">
        {reviews.map((review, i) => (
          <article className="review-card" key={i}>
            <span className="review-card__quote-mark" aria-hidden="true">
              "
            </span>
            <p className="review-card__text">{review.text}</p>
            <div className="review-card__stars" aria-label="5 out of 5 stars">
              {"★★★★★"}
            </div>
          </article>
        ))}
      </div>

      <a
        className="reviews__cta"
        href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
        target="_blank"
        rel="noopener noreferrer"
      >
        Write a Google review →
      </a>
    </section>
  );
}
