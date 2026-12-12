import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS_LIST } from '../data/smartechData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section section--alt">
      <div className="container">
        <div className="section__head">
          <div>
            <span className="eyebrow">Verified Reputation</span>
            <h2 className="section__title">Trusted by Homeowners Across Nagpur</h2>
          </div>

          <div className="reviews-summary">
            <div className="reviews-summary__score">{BUSINESS_INFO.rating}</div>
            <div>
              <div style={{ display: 'flex', gap: 3, color: '#b8732e', marginBottom: 4 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Based on <strong>{BUSINESS_INFO.reviewCount} Google reviews</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {REVIEWS_LIST.map((review) => (
            <article key={review.author} className="review-card">
              <div>
                <div className="review-card__stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="review-card__quote" style={{ marginTop: 14 }}>
                  “{review.quote}”
                </p>
              </div>

              <div className="review-card__author">
                <div>
                  <div className="review-card__name">{review.author}</div>
                  <div className="review-card__area">{review.area}</div>
                </div>
                <span className="tag-pill" style={{ fontSize: '0.72rem' }}>
                  {review.system}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 28, textAlign: 'center' }}>
          <a
            href={BUSINESS_INFO.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--secondary"
          >
            <span>View SMARTECH AUTOMATION on Google Maps</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
