import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ButterflyLogo } from '../../components/layout/Header.jsx';

const rays = Array.from({ length: 28 }, (_, index) => ({
  '--ray-angle': `${index * 360 / 28 + (index % 3) * 3}deg`,
  '--ray-delay': `${(index % 5) * 16}ms`,
  '--ray-length': `${25 + (index * 17 % 42)}vmin`,
}));

/** A short, decorative transition; it does not calculate simulation results. */
export default function RealityTransition() {
  const statusRef = useRef(null);
  useEffect(() => { statusRef.current?.focus({ preventScroll: true }); }, []);

  return createPortal(
    <div className="reality-transition">
      <div className="reality-transition__space" aria-hidden="true">
        <div className="reality-transition__halo" />
        <div className="reality-transition__rays">
          {rays.map((style, index) => <span className="reality-transition__ray" style={style} key={index} />)}
        </div>
        <div className="reality-transition__ring reality-transition__ring--outer" />
        <div className="reality-transition__ring reality-transition__ring--inner" />
      </div>
      <div className="reality-transition__status" role="status" aria-live="polite" aria-atomic="true" tabIndex={-1} ref={statusRef}>
        <ButterflyLogo className="reality-transition__logo" />
        <p>Формирование новой временной линии…</p>
      </div>
    </div>, document.body,
  );
}
