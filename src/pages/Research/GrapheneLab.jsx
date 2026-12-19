import React, { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import CarbonLayers from './CarbonLayers';
import ErrorBoundary from '../../components/ErrorBoundary/ErrorBoundary';
import styles from './GrapheneArticle.module.css';

const views = [['perspective', 'Angle'], ['top', 'Top view'], ['edge', 'Side view']];

function supportsWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function GrapheneLab({ scrollRoot }) {
  const sectionRef = React.useRef(null);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState('loading');
  const [module, setModule] = useState(null);
  const Explorer = module?.default;
  const diagram = status === 'unsupported' || status === 'unavailable';
  const [single, setSingle] = useState(false);
  const [separation, setSeparation] = useState(0.45);
  const [view, setView] = useState({ name: 'perspective' });
  const reducedMotion = useReducedMotion();
  const onReady = useCallback(() => setStatus('ready'), []);
  const onUnavailable = useCallback(() => setStatus('unavailable'), []);
  const onOrbitStart = useCallback(() => setView(current => current.name === 'custom' ? current : { name: 'custom' }), []);
  useEffect(() => {
    if (!window.IntersectionObserver || window.location.hash === '#graphene-explorer') {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setMounted(true);
    }, { root: scrollRoot.current, rootMargin: '400px 0px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [scrollRoot]);

  useEffect(() => {
    if (!mounted) return;
    if (!supportsWebGL()) {
      setStatus('unsupported');
      return;
    }
    let current = true;
    import('./GrapheneExplorer').then(
      loaded => { if (current) setModule(loaded); },
      () => { if (current) onUnavailable(); },
    );
    return () => { current = false; };
  }, [mounted, onUnavailable]);

  function retry() {
    if (!module) {
      // A failed module URL can remain cached until the next page load.
      window.history.replaceState(window.history.state, '', '#graphene-explorer');
      window.location.reload();
      return;
    }
    module.clearModelCache();
    setStatus('loading');
  }

  return <section ref={sectionRef} id="graphene-explorer" className={styles.experience} aria-labelledby="explorer-title">
    <header className={styles.explorerHeading} data-graphene-reveal="0">
      <div><span className={styles.eyebrow}>Explore the structure</span><h2 id="explorer-title">From graphite to <span className={styles.textAccent}>graphene.</span></h2></div>
      <span className={styles.labBadge}>{diagram ? 'Layer diagram' : 'Interactive 3D'}</span>
    </header>
    <div className={styles.lab}>
      <div className={styles.labStage}>
        <div className={styles.viewport} data-interactive={status === 'ready'} role="group" aria-label="Carbon structure explorer" aria-busy={mounted && status === 'loading'}>
          {mounted && status === 'loading' && <div className={styles.labPlaceholder} role="status">
            <span className={styles.labLoader} aria-hidden="true" /><p>Loading the structure…</p>
          </div>}
          {diagram && <CarbonLayers separation={separation} single={single} />}
          {Explorer && !diagram && <ErrorBoundary fallback={null} onError={onUnavailable}>
            <Explorer separation={separation} single={single} view={view} onReady={onReady} onUnavailable={onUnavailable} onOrbitStart={onOrbitStart} />
          </ErrorBoundary>}
        </div>
        <div className={styles.labToolbar}>
          {diagram ? <>
            <span className={styles.labStatus} role="status">
              {status === 'unsupported' ? 'Showing a diagram because WebGL 2 is unavailable.' : 'The 3D model could not load. Showing a diagram.'}
            </span>
            {status === 'unavailable' && <div className={styles.labViews}>
              <button type="button" onClick={retry}>{module ? 'Try again' : 'Reload page'}</button>
            </div>}
          </> : <>
            <span className={styles.labHint}>Drag to rotate</span>
            <div className={styles.labViews} role="group" aria-label="Viewing angle">
              {views.map(([name, label]) => <button key={name} type="button" aria-pressed={view.name === name} onClick={() => setView({ name })}>{label}</button>)}
            </div>
          </>}
        </div>
      </div>
      <div className={styles.labControls}>
        <span className={styles.eyebrow}>Choose the material</span>
        <div className={styles.labModes} role="group" aria-label="Material">
          <button type="button" aria-pressed={!single} onClick={() => setSingle(false)}>Graphite</button>
          <button type="button" aria-pressed={single} onClick={() => setSingle(true)}>Graphene</button>
        </div>
        <div className={styles.labExplanation} aria-live="polite" aria-atomic="true">
          <motion.div key={single ? 'sheet' : 'stack'} initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
            <h3>{single ? 'One carbon sheet.' : 'A stack of sheets.'}</h3>
            <p>{single ? 'Isolate one layer and you have graphene. Its carbon atoms are still joined in a honeycomb.' : 'Graphite contains many carbon layers. Move the sheets apart to see how they stack.'}</p>
          </motion.div>
        </div>
        {!single && <div className={styles.labSpacing}>
          <label htmlFor="layer-separation">Layer spacing</label>
          <input id="layer-separation" type="range" min="0" max="1" step="0.01" value={separation} onChange={event => setSeparation(Number(event.target.value))} aria-valuetext={separation < 0.33 ? 'Layers close together' : separation < 0.67 ? 'Layers partly separated' : 'Layers farther apart'} />
          <div aria-hidden="true"><span>Close</span><span>Separated</span></div>
        </div>}
        {single && <p className={styles.labTakeaway}><span aria-hidden="true">●</span> One layer. One atom thick.</p>}
      </div>
    </div>
    <p className={styles.labNote}>Atom sizes and layer spacing are illustrative.</p>
  </section>;
}
