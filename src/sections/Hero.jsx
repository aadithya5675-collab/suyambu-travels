import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { SeatIcon, AirConditionerIcon } from '../components/icons/Icons';
import { useAdaptivePerformance } from '../adaptive/useAdaptivePerformance';
import { businessData } from '../data/business';

const SWIPE_DISTANCE = 40;

export function Hero({ vehicles, onBook }) {
  const { features } = useAdaptivePerformance();
  const [index, setIndex] = useState(0);
  const [loadAll, setLoadAll] = useState(false);
  const startX = useRef(null);
  const car = vehicles[index];

  // Only the first photo competes with the page load; the others follow so switching is instant.
  useEffect(() => {
    const start = () => setLoadAll(true);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  const select = (next) => setIndex((next + vehicles.length) % vehicles.length);

  const handleKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    select(index + step);
  };
  const handlePointerUp = (e) => {
    if (startX.current === null) return;
    const moved = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(moved) > SWIPE_DISTANCE) select(index + (moved < 0 ? 1 : -1));
  };
  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || features.cinematicGSAP !== true) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--tilt-x', `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
    e.currentTarget.style.setProperty('--tilt-y', `${(0.5 - (e.clientY - box.top) / box.height) * 6}deg`);
  };
  const resetTilt = (e) => {
    e.currentTarget.style.removeProperty('--tilt-x');
    e.currentTarget.style.removeProperty('--tilt-y');
  };

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">COIMBATORE • OUTSTATION TRAVEL</span>
          <h1 className="heading-xl">Your Journey.<br />Our Drive.</h1>
          <p className="hero-subtitle">
            {businessData.experience} of comfortable AC travel from Coimbatore, wherever your journey takes you.
          </p>
        </div>

        <div
          className="hero-stage"
          role="group"
          tabIndex={0}
          aria-label="Car photos. Use the left and right arrow keys to change car."
          onKeyDown={handleKeyDown}
          onPointerDown={(e) => { startX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { startX.current = null; }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div className="hero-photos">
            {vehicles.map((v, i) => (i === 0 || loadAll || i === index) && (
              <img
                key={v.id}
                className={i === index ? 'active' : ''}
                src={v.image}
                alt={v.name}
                aria-hidden={i !== index}
                width="1024"
                height="1024"
                fetchPriority={i === 0 ? 'high' : 'low'}
                draggable="false"
              />
            ))}
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-tabs" role="group" aria-label="Choose a car">
            {vehicles.map((v, i) => (
              <button key={v.id} type="button" aria-pressed={i === index} onClick={() => select(i)}>{v.name}</button>
            ))}
          </div>
          <div className="hero-specs" aria-live="polite">
            <strong>{car.name}</strong>
            <span><SeatIcon size={16} />{car.seats} Seater</span>
            <span><AirConditionerIcon size={16} />AC</span>
          </div>
          <Button variant="white" onClick={() => onBook(car.id)}>{`Book ${car.name}`}</Button>
        </div>
      </div>
    </section>
  );
}
