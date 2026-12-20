import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '../hooks.js';

/** لوگوی سه‌بعدی هیرو. تا آماده شدن WebGL (یا اگر WebGL نبود) همان تصویر اصلی لوگو نشان داده می‌شود. */
export default function HeroLogo3D({ label }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const src = `${import.meta.env.BASE_URL}amd-logo.png`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('noscene')) return;
    const conn = navigator.connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
    const lite =
      params.has('lite') ||
      window.matchMedia('(max-width: 768px)').matches ||
      (navigator.hardwareConcurrency || 8) <= 4 ||
      (navigator.deviceMemory || 8) <= 4;
    let handle = null;
    let disposed = false;
    import('../three/createLogoScene.js')
      .then(({ createLogoScene }) => {
        if (disposed) return;
        try {
          handle = createLogoScene(canvas, { textureUrl: src, lite, reduced: prefersReduced() });
          setReady(true);
        } catch {
          // WebGL در دسترس نیست؛ تصویر ثابت لوگو می‌ماند
        }
      })
      .catch(() => {});
    return () => {
      disposed = true;
      if (handle) handle.dispose();
    };
  }, [src]);

  return (
    <div className="hero-logo" role="img" aria-label={label}>
      <img className={`hero-logo__fallback ${ready ? 'is-hidden' : ''}`} src={src} alt="" width="1320" height="506" decoding="async" fetchPriority="high" />
      <canvas ref={canvasRef} className={`hero-logo__canvas ${ready ? 'is-ready' : ''}`} aria-hidden="true" />
    </div>
  );
}
