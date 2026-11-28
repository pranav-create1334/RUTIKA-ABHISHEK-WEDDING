import { useRef, type ReactNode } from 'react';
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type UseScrollOptions,
} from 'framer-motion';

const DEFAULT_OFFSET: UseScrollOptions['offset'] = ['start 0.98', 'start 0.45'];

type ScrollDropProps = {
  children: ReactNode;
  className?: string;
  from?: number;
  offset?: UseScrollOptions['offset'];
};

/**
 * Drops content into place as it enters the viewport and lifts it back out
 * when the visitor scrolls up. Unlike a one-shot reveal, this is tied directly
 * to scroll position in both directions.
 */
export function ScrollDrop({
  children,
  className = '',
  from = -34,
  offset = DEFAULT_OFFSET,
}: ScrollDropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [from, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { y, opacity }}>
      {children}
    </m.div>
  );
}
