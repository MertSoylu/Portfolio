import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './ai-orbit.css';

const marks = [
  {
    name: 'OpenAI',
    shape: (
      <g fill="none" stroke="currentColor" strokeWidth="4.1" strokeLinejoin="round">
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 60} 32 32)`}
            d="M24 36.62V16.6L36.5 9.38A12.18 12.18 0 0 1 53.84 24.59"
          />
        ))}
      </g>
    ),
  },
  {
    name: 'Claude',
    shape: (
      <g fill="currentColor">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 30} 32 32)`}
            d={i % 3 === 0 ? 'M29 34 28 4 34 3 35 34Z' : 'M29 34 30 7 36 6 35 34Z'}
          />
        ))}
      </g>
    ),
  },
  {
    name: 'Gemini',
    shape: (
      <path
        fill="currentColor"
        d="M32 1A32 32 0 0 0 63 32 32 32 0 0 0 32 63 32 32 0 0 0 1 32 32 32 0 0 0 32 1"
      />
    ),
  },
  {
    name: 'OpenCode',
    shape: (
      <g fill="currentColor">
        <path fillRule="evenodd" d="M8 4H56V60H8ZM18 14V50H46V14Z" />
        <path opacity=".55" d="M18 24H38V50H18Z" />
      </g>
    ),
  },
];

// Reuse the silhouette for each slice of the bevel without duplicating its paths.
function Relief({ mark }) {
  const id = useId().replace(/:/g, '');
  const outline = '#' + id;
  return (
    <svg viewBox="-6 -7 78 82" aria-hidden="true" className="orbit-mark">
      <defs>
        <g id={id}>{mark.shape}</g>
        <linearGradient id={id + 'light'} x1="0" y1="0" x2=".45" y2="1">
          <stop stopColor="#fff1ce" />
          <stop offset=".22" stopColor="#ffad51" />
          <stop offset=".46" stopColor="#ff6416" />
          <stop offset=".72" stopColor="#ff8c29" />
          <stop offset="1" stopColor="#fa4500" />
        </linearGradient>
        <mask id={id + 'mask'} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <use href={outline} color="white" />
        </mask>
      </defs>
      {Array.from({ length: 14 }, (_, i) => (
        <use
          key={i}
          href={outline}
          x={(14 - i) * 0.25}
          y={(14 - i) * 0.45}
          color={i === 0 ? '#ff691a' : `hsl(16 98% ${17 + i * 1.45}%)`}
        />
      ))}
      <use href={outline} color="#ffdb99" y="-.4" />
      <rect width="64" height="64" fill={`url(#${id}light)`} mask={`url(#${id}mask)`} />
    </svg>
  );
}

export default function AIOrbit() {
  const { isTurkish } = useLanguage();
  const [paused, setPaused] = useState(false);
  const scene = useRef(null);

  useEffect(() => {
    const element = scene.current;
    let visible = false;
    const update = () => element.classList.toggle('in-view', visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <div ref={scene} className="ai-orbit" data-paused={paused}>
      <svg className="star-field" viewBox="0 0 600 480" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <circle
            key={i}
            cx={8 + ((i * 173) % 584)}
            cy={10 + ((i * i * 31) % 461)}
            r={i % 7 ? 0.9 : 2.1}
            fill="currentColor"
            opacity={0.22 + (i % 6) * 0.12}
          />
        ))}
      </svg>
      <div className="orbit-space" aria-hidden="true">
        <div className="orbital-track" />
        <div className="planet" />
        {marks.map((mark, index) => (
          <div
            key={mark.name}
            className="satellite"
            style={{ animationDelay: `-${((index + 0.38) * 24) / marks.length}s` }}
          >
            <Relief mark={mark} />
          </div>
        ))}
      </div>
      <button
        type="button"
        className="orbit-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={
          isTurkish
            ? paused
              ? 'Yörünge hareketini sürdür'
              : 'Yörünge hareketini duraklat'
            : paused
              ? 'Resume orbit'
              : 'Pause orbit'
        }
      />
    </div>
  );
}
