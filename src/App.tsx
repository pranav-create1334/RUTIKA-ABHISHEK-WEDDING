import { lazy, Suspense, useEffect, useState } from 'react';
import { EnvelopeOpener } from './components/EnvelopeOpener';
import { wedding } from './data/wedding';
import { registerAudio } from './lib/music';

/** The animated site is fetched during the envelope sequence, not on first paint. */
const Site = lazy(() => import('./Site'));

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    if (opened) window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  const open = async () => {
    await import('./Site');
    setOpened(true);
  };

  return (
    <div className="min-h-[100svh] bg-maroon-dark">
      {wedding.audio.src && (
        <audio
          ref={(element) => {
            if (element) registerAudio(element);
          }}
          src={wedding.audio.src}
          loop
          preload="auto"
          hidden
          data-testid="wedding-audio"
        />
      )}
      <main className="relative min-h-[100svh] w-full overflow-hidden bg-maroon-dark">
        {!opened ? (
          <EnvelopeOpener onOpen={open} onPrepare={() => void import('./Site')} />
        ) : (
          <Suspense fallback={null}>
            <Site />
          </Suspense>
        )}
      </main>
    </div>
  );
}
