import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export default function useStoryNavigation(page, chapters) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(chapters[0].id);

  function navigate(id, focus = false) {
    const target = page.current?.querySelector(`#${CSS.escape(id)}`);
    if (!target) return;
    target.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
    window.history.replaceState(window.history.state, '', `#${id}`);
    if (focus) target.querySelector('h2')?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const root = page.current;
    if (!root) return undefined;
    const nodes = chapters.map(ch => root.querySelector(`#${ch.id}`));
    let frame;

    const update = () => {
      frame = null;
      const index = Math.max(
        0,
        nodes.findLastIndex(node => node && node.getBoundingClientRect().top <= 210)
      );
      setActive(chapters[index].id);
      const progress = chapters.length > 1 ? index / (chapters.length - 1) : 0;
      root.style.setProperty('--rail-progress', progress.toFixed(4));
      root.style.setProperty(
        '--reading-progress',
        String(root.scrollTop / Math.max(1, root.scrollHeight - root.clientHeight))
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const alignHash = () => {
      const id = window.location.hash.slice(1);
      if (id) root.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    };

    const initialFrame = requestAnimationFrame(() => {
      alignHash();
      update();
    });

    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', alignHash);
    return () => {
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', alignHash);
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(frame);
    };
  }, [page, chapters]);

  return { active, navigate };
}
