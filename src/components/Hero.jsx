import { useEffect, useRef, useState } from "react";
import heroTrackingPoster from "../assets/projects/result_multiviewx-poster.jpg";
import heroTrackingVideo from "../assets/projects/result_multiviewx.mp4";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function Hero() {
  const { messages } = useLocale();
  const videoRef = useRef(null);
  const [showVideoControls, setShowVideoControls] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.play().catch((error) => {
      if (error.name === "NotAllowedError") {
        setShowVideoControls(true);
        return;
      }

      console.error("Hero video could not start playing.", error);
    });
  }, [prefersReducedMotion]);

  return (
    <section className="hero">
      <div className="hero__copy">
        <p className="hero__eyebrow">{messages.hero.eyebrow}</p>
        <h1 className="hero__title">{messages.hero.title}</h1>
        <p className="hero__subtitle">{messages.hero.description}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projetos">
            {messages.hero.primaryAction}
          </a>
          <a className="button button--ghost" href="#sobre">
            {messages.hero.secondaryAction}
          </a>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__frame">
          <video
            ref={videoRef}
            className="hero__video"
            src={heroTrackingVideo}
            poster={heroTrackingPoster}
            aria-label={messages.hero.visualAlt}
            controls={showVideoControls}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
          />
          <span className="hero__corner hero__corner--top" />
          <span className="hero__corner hero__corner--bottom" />
        </div>
        <div className="hero__squares">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
