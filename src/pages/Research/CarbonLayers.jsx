import React, { useId } from 'react';

// Seven adjacent hexagons. Adjacent rings share both atoms on their common edge.
const corners = [[-2, 0], [-1, -1], [1, -1], [2, 0], [1, 1], [-1, 1]];
const centers = [[0, 0], [0, -2], [0, 2], [-3, -1], [-3, 1], [3, -1], [3, 1]];
const atoms = new Map();
const bonds = centers.map(([cx, cy]) => {
  const points = corners.map(([dx, dy]) => {
    // Oblique projection keeps the carbon atoms circular.
    const x = (cx + dx) * 19 + (cy + dy) * 12;
    const y = (cy + dy) * 15;
    atoms.set([x, y].join(','), [x, y]);
    return [x, y];
  });
  return 'M' + points.join('L') + 'Z';
}).join(' ');

export default function CarbonLayers({ single, separation }) {
  const id = useId();
  const spacing = 26 + 68 * separation;
  return (
    <svg width="100%" height="100%" viewBox="-180 -160 360 320" role="img"
      aria-label={single ? 'One graphene sheet of carbon atoms' : 'Three stacked honeycomb sheets in graphite'}>
      <defs>
        <radialGradient id={id} cx=".3" cy=".27" r=".78">
          <stop stopColor="#ffe1bf" />
          <stop offset=".55" stopColor="#d89763" />
          <stop offset="1" stopColor="#834728" />
        </radialGradient>
        <g id={id + '-layer'}>
          <path d={bonds} stroke="#c98c61" strokeWidth="5" fill="none" />
          {Array.from(atoms, ([key, [x, y]]) => (
            <circle key={key} cx={x} cy={y} r="8" fill={`url(#${id})`} />
          ))}
        </g>
      </defs>
      {(single ? [0] : [1, 0, -1]).map(layer => (
        <use key={layer} href={'#' + id + '-layer'} x={!single && layer === 0 ? 19 : 0}
          y={layer * spacing} opacity={single ? 1 : 0.75 - 0.25 * layer} />
      ))}
    </svg>
  );
}
