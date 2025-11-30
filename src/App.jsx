// App.jsx
// Place your media files in the public/ folder or adjust the paths below.
// Images expected: 1.jpg through 9.jpg
// Videos expected: 1.mp4, 2.mp4, 3.mp4, 4.mp4 (optimized quality)

import React, { useEffect, useState, useRef } from "react";

export default function App() {
  // Edit filenames here if yours are different.
  const images = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg", "/6.jpg", "/7.jpg", "/8.jpg", "/9.jpg"];
  // Reduced video quality for better performance
  const videos = ["/1.mp4", "/2.mp4", "/3.mp4", "/4.mp4"];

  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const DURATION = 8000; // ms per video

  useEffect(() => {
    // cycle videos
    timeoutRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % videos.length);
    }, DURATION);
    return () => clearInterval(timeoutRef.current);
  }, [videos.length]);

  return (
    <div className="app-root">
      {/* Background video stack */}
      <div className="video-stack" aria-hidden>
        {videos.map((src, i) => (
          <video
            key={src}
            className={`bg-video ${i === index ? "active" : ""}`}
            src={src}
            autoPlay
            muted
            loop
            playsInline
          />
        ))}
      </div>

      {/* Overlay: poem and images */}
      <main className="overlay">
        <article className="poem-card">
          <h1>À Fatou</h1>
          <pre className="poem-text">
{`Princesse aux éclats de lumière,
Ton sourire captive, doux et sincère.
Sous ta peau d’ébène au reflet clair,
Chante une grâce que nul ne peut taire.

Ta voix apaise, ta présence rassure,
Tu lies les âmes par ton allure.
Sociable étoile, rire éclatant,
Tu rends le monde plus indulgent.

Mais voilà, ton charme désarme,
Dans nos tourments, tu verses le calme,
Et pourtant, dans l’instant troublant,
Ton éclat nous fait perdre le sang-froid du temps.

Fatou, beauté simple et souveraine,
Ton nom résonne comme une haleine
De joie, d’espoir et de feu tendre,
Un rêve qu’on ne peut que suspendre.`}
          </pre>

          <div className="photo-row" aria-hidden>
            {images.map((src) => (
              <img key={src} src={src} alt="photo" className="thumb" />
            ))}
          </div>
        </article>
      </main>

      {/* Small controls */}
      <div className="controls">
        {videos.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "on" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`aller à la vidéo ${i + 1}`}
          />
        ))}
      </div>

      {/* Styles */}
      <style>{`
        :root{--overlay-bg: rgba(0,0,0,0.45); --card-bg: rgba(255,255,255,0.08);}
        *{box-sizing:border-box}
        html,body,#root{height:100%;margin:0}
        .app-root{position:relative;min-height:100vh;overflow:hidden;font-family:Inter, system-ui, sans-serif}

        .video-stack{position:fixed;inset:0;z-index:0}
        .bg-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1s ease}
        .bg-video.active{opacity:1}

        .overlay{position:relative;z-index:3;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem}
        .poem-card{max-width:900px;width:100%;background:var(--overlay-bg);backdrop-filter:blur(6px);border-radius:14px;padding:28px;color:#fff;box-shadow:0 6px 30px rgba(0,0,0,0.4);text-align:center}
        .poem-card h1{margin:0 0 12px;font-size:28px;letter-spacing:0.4px}
        .poem-text{white-space:pre-wrap;margin:0;font-size:16px;line-height:1.45}

        .photo-row{display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap}
        .thumb{
          width:72px;height:72px;
          object-fit:cover;
          border-radius:8px;
          border:2px solid rgba(255,255,255,0.12);
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          z-index: 1;
        }
        .thumb:hover{
          transform: scale(3);
          z-index: 5;
          box-shadow: 0 4px 20px rgba(0,0,0,0.5);
          border-color: rgba(255,255,255,0.3);
        }

        .controls{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:4;display:flex;gap:8px}
        .dot{width:12px;height:12px;border-radius:50%;border:0;background:rgba(255,255,255,0.35);cursor:pointer}
        .dot.on{background:#fff}

        @media (max-width:640px){
          .poem-card{padding:18px}
          .poem-text{font-size:14px}
          .thumb{width:56px;height:56px}
        }
      `}</style>
    </div>
  );
}
