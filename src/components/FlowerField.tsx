import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';

type FlowerKind = 'marigold' | 'jasmine' | 'rose';

type Bloom = {
  id: number;
  kind: FlowerKind;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  rotation: number;
  duration: number;
};

const ambient: Array<{
  left: string;
  delay: string;
  duration: string;
  drift: string;
  spin: string;
  size: number;
  kind: FlowerKind;
}> = [
  { left: '4%', delay: '0.4s', duration: '15s', drift: '34px', spin: '210deg', size: 18, kind: 'marigold' },
  { left: '11%', delay: '5.2s', duration: '18s', drift: '-26px', spin: '-170deg', size: 13, kind: 'jasmine' },
  { left: '19%', delay: '9.1s', duration: '13s', drift: '48px', spin: '300deg', size: 20, kind: 'rose' },
  { left: '28%', delay: '2.3s', duration: '17s', drift: '-38px', spin: '-240deg', size: 15, kind: 'marigold' },
  { left: '36%', delay: '11.4s', duration: '14s', drift: '26px', spin: '190deg', size: 12, kind: 'jasmine' },
  { left: '44%', delay: '6.7s', duration: '19s', drift: '-50px', spin: '-310deg', size: 17, kind: 'rose' },
  { left: '53%', delay: '1.1s', duration: '16s', drift: '42px', spin: '260deg', size: 14, kind: 'jasmine' },
  { left: '61%', delay: '10.3s', duration: '14.5s', drift: '-30px', spin: '-220deg', size: 19, kind: 'marigold' },
  { left: '69%', delay: '3.8s', duration: '17.5s', drift: '30px', spin: '230deg', size: 12, kind: 'rose' },
  { left: '77%', delay: '8.4s', duration: '13.5s', drift: '-44px', spin: '-280deg', size: 16, kind: 'jasmine' },
  { left: '85%', delay: '0.8s', duration: '18.5s', drift: '24px', spin: '180deg', size: 18, kind: 'marigold' },
  { left: '92%', delay: '6.1s', duration: '15.5s', drift: '-34px', spin: '-250deg', size: 14, kind: 'rose' },
  { left: '33%', delay: '13.7s', duration: '16.5s', drift: '-20px', spin: '-200deg', size: 13, kind: 'jasmine' },
  { left: '57%', delay: '12.2s', duration: '12.5s', drift: '16px', spin: '160deg', size: 15, kind: 'marigold' },
];

function Flower({ kind, className = '' }: { kind: FlowerKind; className?: string }) {
  if (kind === 'jasmine') {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <g fill="#FFF8E7" stroke="rgba(201,162,75,.45)" strokeWidth=".8">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse key={angle} cx="20" cy="10.5" rx="5.4" ry="8.2" transform={`rotate(${angle} 20 20)`} />
          ))}
        </g>
        <circle cx="20" cy="20" r="4.2" fill="#E2C37A" />
      </svg>
    );
  }

  if (kind === 'rose') {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <g fill="#E7B7B0" stroke="rgba(110,15,46,.22)" strokeWidth=".7">
          <ellipse cx="20" cy="11" rx="6.4" ry="8.4" />
          <ellipse cx="20" cy="29" rx="6.4" ry="8.4" />
          <ellipse cx="11" cy="20" rx="8.4" ry="6.4" />
          <ellipse cx="29" cy="20" rx="8.4" ry="6.4" />
        </g>
        <g fill="#D98F8A" stroke="rgba(110,15,46,.25)" strokeWidth=".6">
          <ellipse cx="15" cy="15" rx="5.8" ry="7" transform="rotate(-40 15 15)" />
          <ellipse cx="25" cy="25" rx="5.8" ry="7" transform="rotate(-40 25 25)" />
        </g>
        <circle cx="20" cy="20" r="4.8" fill="#B94A5A" />
        <circle cx="20" cy="20" r="2.4" fill="#8F2740" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g fill="#E8A72E" stroke="rgba(110,15,46,.25)" strokeWidth=".6">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse key={angle} cx="20" cy="9.4" rx="4.2" ry="7.6" transform={`rotate(${angle} 20 20)`} />
        ))}
      </g>
      <circle cx="20" cy="20" r="5.2" fill="#C96A18" />
      <circle cx="20" cy="20" r="2.4" fill="#F6D27A" />
    </svg>
  );
}

/**
 * A fixed, pointer-transparent flower layer. Ambient blooms drift down all the
 * time; moving, tapping or scrolling releases a small burst under the pointer.
 */
export function FlowerField() {
  const reduced = useReducedMotion();
  const [blooms, setBlooms] = useState<Bloom[]>([]);
  const [visible, setVisible] = useState(true);
  const nextId = useRef(1);
  const lastSpawn = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === 'visible');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const spawn = (clientX: number, clientY: number, amount: number) => {
      const now = performance.now();
      if (now - lastSpawn.current < 90) return;
      lastSpawn.current = now;

      const kinds: FlowerKind[] = ['marigold', 'jasmine', 'rose'];
      const next: Bloom[] = Array.from({ length: amount }, () => {
        const id = nextId.current++;
        return {
          id,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          x: clientX,
          y: clientY,
          dx: (Math.random() - 0.5) * 150,
          dy: 70 + Math.random() * 120,
          size: 10 + Math.random() * 14,
          rotation: (Math.random() - 0.5) * 240,
          duration: 1.8 + Math.random() * 1.2,
        };
      });

      setBlooms((current) => [...current.slice(-34), ...next]);
      const timer = window.setTimeout(() => {
        setBlooms((current) => current.filter((bloom) => !next.some((item) => item.id === bloom.id)));
      }, 3200);
      timers.current.push(timer);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') spawn(event.clientX, event.clientY, 1);
    };
    const onPointerDown = (event: PointerEvent) => {
      spawn(event.clientX, event.clientY, 4);
    };
    let lastScroll = 0;
    const onScroll = () => {
      const now = performance.now();
      if (now - lastScroll < 480) return;
      lastScroll = now;
      spawn(Math.random() * window.innerWidth, window.innerHeight * (0.62 + Math.random() * 0.24), 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      className={`flower-field pointer-events-none fixed inset-0 z-30 overflow-hidden ${visible ? '' : 'is-paused'}`}
      aria-hidden="true"
      data-testid="flower-field"
    >
      {ambient.map((flower, index) => (
        <span
          key={index}
          className="flower-fall"
          style={
            {
              left: flower.left,
              '--delay': flower.delay,
              '--duration': flower.duration,
              '--drift': flower.drift,
              '--spin': flower.spin,
              width: flower.size,
              height: flower.size,
            } as CSSProperties
          }
        >
          <Flower kind={flower.kind} className="h-full w-full" />
        </span>
      ))}

      {blooms.map((bloom) => (
        <span
          key={bloom.id}
          className="flower-pop"
          style={
            {
              left: bloom.x,
              top: bloom.y,
              width: bloom.size,
              height: bloom.size,
              '--dx': `${bloom.dx}px`,
              '--dy': `${bloom.dy}px`,
              '--rot': `${bloom.rotation}deg`,
              '--duration': `${bloom.duration}s`,
            } as CSSProperties
          }
        >
          <Flower kind={bloom.kind} className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}
