import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import ModalDialog from '../../components/ModalDialog';
import s from './FigureLightbox.module.css';

export default function FigureLightbox({ item, onClose }) {
  const reduceMotion = useReducedMotion();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [panelId, setPanelId] = useState(item.initialPanel || 'full');
  const dragOrigin = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const normalZoomRef = useRef(null);

  const stageRef = useRef(null);

  const panels = item.panels || null;
  const activePanel = panels?.find(p => p.id === panelId) || null;
  const isCropped = Boolean(activePanel && activePanel.id !== 'full');
  const [naturalW, naturalH] = item.dimensions || [1200, 800];

  // Horizontal strips use span. Multi-row plates also specify a vertical crop.
  const spanX = activePanel?.spanX ?? activePanel?.span ?? 1;
  const spanY = activePanel?.spanY ?? 1;
  const cropRatio = (naturalW * spanX) / (naturalH * spanY);

  const moveImage = (x, y) => {
    const stage = stageRef.current;
    const image = stage.firstElementChild;
    const maxX = Math.max(0, (image.offsetWidth * zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * zoom - stage.clientHeight) / 2);
    setPan({
      x: Math.max(-maxX, Math.min(x, maxX)),
      y: Math.max(-maxY, Math.min(y, maxY)),
    });
  };

  const handlePointerDown = event => {
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragOrigin.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
  };

  const handlePointerMove = event => {
    if (!dragging || zoom <= 1) return;
    moveImage(
      dragOrigin.current.px + event.clientX - dragOrigin.current.x,
      dragOrigin.current.py + event.clientY - dragOrigin.current.y,
    );
  };

  const handlePointerUp = () => setDragging(false);

  const chooseZoom = nextZoom => {
    setZoom(nextZoom);
    if (nextZoom < zoom) setPan({ x: 0, y: 0 });
  };

  const choosePanel = nextId => {
    setPanelId(nextId);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return createPortal(
    <ModalDialog
      className={s.lightboxBackdrop}
      onDismiss={onClose}
      aria-label={`Inspect ${item.title}`}
    >
      <motion.div
        className={s.lightboxDialog}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={s.lightboxHeader}>
          <div className={s.lightboxMeta}>
            <span>{item.eyebrow || 'Figure inspection'}</span>
            <h3>{item.title}</h3>
          </div>
          <div className={s.lightboxToolbar}>
            <div className={s.lightboxZoomGroup} role="group" aria-label="Zoom level">
              {[1, 2, 3].map(level => (
                <button
                  key={level}
                  ref={level === 1 ? normalZoomRef : undefined}
                  type="button"
                  aria-pressed={zoom === level}
                  onClick={() => chooseZoom(level)}
                >
                  {level}×
                </button>
              ))}
            </div>
            {(zoom > 1 || pan.x !== 0 || pan.y !== 0) && (
              <button
                type="button"
                onClick={() => {
                  chooseZoom(1);
                  normalZoomRef.current.focus();
                }}
              >
                Reset
              </button>
            )}
            <a href={item.src} target="_blank" rel="noopener noreferrer">
              Raw file ↗
            </a>
            <button
              data-initial-focus
              type="button"
              className={s.lightboxClose}
              onClick={onClose}
              aria-label="Close figure viewer"
            >
              Close ✕
            </button>
          </div>
        </div>

        {panels && (
          <div className={s.lightboxPanels} role="group" aria-label="Focus panel inside figure">
            {panels.map(panel => (
              <button
                key={panel.id}
                type="button"
                aria-pressed={panel.id === panelId}
                onClick={() => choosePanel(panel.id)}
              >
                {panel.label}
              </button>
            ))}
          </div>
        )}

        <div
          className={`${s.lightboxStage} ${item.isPaperFigure ? s.lightboxPaper : ''}`}
          ref={stageRef}
          tabIndex={zoom > 1 ? 0 : undefined}
          role="group"
          aria-label="Figure. When zoomed, use the arrow keys to pan."
          onKeyDown={event => {
            const delta = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[event.key];
            if (zoom > 1 && delta) {
              event.preventDefault();
              moveImage(pan.x + delta[0], pan.y + delta[1]);
            }
          }}
          data-zoomed={zoom > 1 || undefined}
          data-dragging={dragging || undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div
            className={s.lightboxTransform}
            style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
          >
            {isCropped ? (
              <div
                className={s.panelCropFrame}
                style={{
                  width: `min(82vw, 760px, calc(62vh * ${cropRatio}))`,
                  aspectRatio: cropRatio,
                }}
              >
                <img
                  src={item.src}
                  width={naturalW}
                  height={naturalH}
                  alt={activePanel.alt || item.alt}
                  draggable={false}
                  style={{
                    width: `${100 / spanX}%`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                    height: 'auto',
                    transform: `translate(${-activePanel.x0 * 100}%, ${-(activePanel.y0 ?? 0) * 100}%)`,
                  }}
                />
              </div>
            ) : (
              <img src={item.src} width={naturalW} height={naturalH} alt={item.alt} draggable={false} />
            )}
          </div>
        </div>

        <p className={s.lightboxCaption}>
          {item.caption} {zoom > 1 ? '· Drag the image or use the arrow keys to pan' : '· Choose 2× or 3× to inspect the details'}
        </p>
      </motion.div>
    </ModalDialog>,
    document.body
  );
}
