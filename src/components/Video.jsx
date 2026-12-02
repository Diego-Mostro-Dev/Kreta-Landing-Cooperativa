import React, { useState } from "react";
import "../assets/css/video.css";

export default function Video({ videoId }) {
  const [loaded, setLoaded] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  const fallbackThumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  const handleThumbnailError = (event) => {
    if (event.currentTarget.dataset.fallback) return;
    event.currentTarget.dataset.fallback = "true";
    event.currentTarget.src = fallbackThumbnail;
  };

  return (
    <section className="video" aria-label="Video de presentación de Kreta">
      {!loaded ? (
        <button
          type="button"
          className="video__preview"
          onClick={() => setLoaded(true)}
          aria-label="Reproducir video de presentación de Kreta"
        >
          <img
            src={thumbnail}
            alt="Vista previa del video de presentación de Kreta"
            className="video__thumbnail"
            fetchpriority="high"
            onError={handleThumbnailError}
          />
          <span className="video__play" aria-hidden="true">
            <svg viewBox="0 0 12 14" focusable="false">
              <path d="M0 0 12 7 0 14Z" />
            </svg>
          </span>
        </button>
      ) : (
        <iframe
          title="Video de presentación de Kreta"
          className="video__iframe"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&loop=1&rel=0`}
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      )}
    </section>
  );
}
