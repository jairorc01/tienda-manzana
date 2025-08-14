import React from 'react';
import './ProductCarousel.css';

const slides = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1726732946451-98690db97aae?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "iPhone"
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=815&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "iPad"
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1645283127031-1d33492a3941?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "MacBook"
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1558126319-c9feecbf57ee?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Apple Watch"
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Airpods"
  }
];

export default function ProductCarousel() {
  return (
    <div
      id="productCarousel"
      className="carousel slide carousel-fade mb-5 custom-carousel"
      data-bs-ride="carousel"
      data-bs-interval="5000"
      data-bs-pause="false"
    >
      <div className="carousel-indicators">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            data-bs-target="#productCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? 'active' : ''}
            aria-current={i === 0 ? 'true' : undefined}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((s, i) => (
          <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={s.id}>
            <img
              src={s.img}
              className="d-block w-100"
              alt={s.alt}
              style={{ objectFit: 'cover', height: '420px' }}
            />
            <div className="carousel-caption d-none d-md-block">
              <h5>{s.alt}</h5>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#productCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#productCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
