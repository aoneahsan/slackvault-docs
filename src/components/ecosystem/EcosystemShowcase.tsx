import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { CURRENT_PRODUCT_ID, ECOSYSTEM_BAND, type EcosystemProduct } from '@site/src/data/ecosystem';
import { relFor } from '@site/plugins/linkPolicy';
import styles from './styles.module.css';

/** Seconds per slide, fixed across every Zaions product. */
const SLIDE_MS = 10_000;
const PRODUCTS = ECOSYSTEM_BAND.filter((product) => product.id !== CURRENT_PRODUCT_ID);

/**
 * One product, with do-follow links to its site and its docs (our own products pass credit). The name is an h2 on
 * /ecosystem, straight under the page's h1, and an h3 in the band, under the band's own h2.
 */
export function EcosystemCard({ product, level = 3 }: { product: EcosystemProduct; level?: 2 | 3 }): ReactNode {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <article className={styles.card}>
      <img src={product.logo} alt="" width={40} height={40} loading="lazy" />
      <Heading>{product.name}</Heading>
      <p>{product.line}</p>
      <div className={styles.actions}>
        <a href={product.liveUrl} target="_blank" rel={relFor(product.liveUrl)}>Visit {product.visitName}</a>
        {product.docsUrl ? (
          <a href={product.docsUrl} target="_blank" rel={relFor(product.docsUrl)}>{product.visitName} docs</a>
        ) : null}
      </div>
    </article>
  );
}

/**
 * "More from Zaions" before the footer of every page. Docusaurus prerenders it, so the cards are in the HTML a
 * crawler fetches. One card moves every 10 s; it holds while pointer or focus is inside, when paused, and never moves
 * under reduced motion.
 */
export default function EcosystemShowcase(): ReactNode {
  const trackRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('li');
    if (!track || !card) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const left = direction === 1 && atEnd ? 0 : track.scrollLeft + direction * (card.offsetWidth + 16);
    track.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  useEffect(() => {
    if (paused || held || reducedMotion) return undefined;
    const timer = window.setInterval(() => step(1), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, held, reducedMotion, step]);

  return (
    <section className={styles.band} aria-labelledby="more-from-zaions">
      <div className="container">
        <div className={styles.head}>
          <div>
            <h2 id="more-from-zaions">More from Zaions</h2>
            <p>Other apps built by Ahsan Mahmood and the Zaions team.</p>
          </div>
          <div className={styles.controls}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous product">‹</button>
            {reducedMotion ? null : (
              <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}
                aria-label={paused ? 'Play the slides' : 'Pause the slides'}>
                {paused ? '▶' : '❚❚'}
              </button>
            )}
            <button type="button" onClick={() => step(1)} aria-label="Next product">›</button>
          </div>
        </div>
        <ul ref={trackRef} className={styles.track} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          {PRODUCTS.map((product) => (
            <li key={product.id}><EcosystemCard product={product} /></li>
          ))}
        </ul>
        <p className={styles.all}><Link to="/ecosystem">See all products from Zaions →</Link></p>
      </div>
    </section>
  );
}
