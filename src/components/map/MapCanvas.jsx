import { createElement, useEffect, useEffectEvent, useRef, useState } from 'react';
import { Map, Globe, Mountain, Maximize2, RotateCcw } from '@ceylon/icons';
import { categories } from '../../data/mapLocations';

const layers = [
  ['streets', 'Vibrant Map', Map],
  ['satellite', 'Satellite', Globe],
  ['terrain', 'Highland Topo', Mountain],
];

export default function MapCanvas({ visible, active, onPick, onReset, controller }) {
  const container = useRef(null);
  const [api, setApi] = useState(null);
  const [layer, setLayer] = useState('streets');
  const [error, setError] = useState(false);
  const [failed, setFailed] = useState(false);
  const pick = useEffectEvent((place) => onPick(place));

  useEffect(() => {
    let cancelled = false;
    import('./createMap')
      .then(({ createMap }) => {
        if (cancelled) return;
        controller.current = createMap(container.current, pick, setError);
        setApi(controller.current);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      controller.current?.destroy();
      controller.current = null;
    };
  }, [controller]);
  useEffect(() => {
    api?.changeLayer(layer);
  }, [api, layer]);
  useEffect(() => {
    api?.display(visible, active);
  }, [api, visible, active]);

  return (
    <div className="atlas-canvas" id="island-map">
      <div className="atlas-controls">
        <div className="atlas-layers" role="group" aria-label="Map style">
          {layers.map(([id, label, Icon]) => (
            <button key={id} aria-pressed={layer === id} disabled={!api} onClick={() => setLayer(id)}>
              {createElement(Icon, { size: 14 })}
              {label}
            </button>
          ))}
        </div>
        <div className="atlas-frame">
          <button
            disabled={!api}
            onClick={() => {
              onReset();
              api.fit();
            }}
          >
            <RotateCcw size={14} /> Reset Island
          </button>
          <button disabled={!api || !visible.length} onClick={() => api.fit(visible)}>
            <Maximize2 size={14} /> Fit Visible
          </button>
        </div>
      </div>
      <div
        className="atlas-surface"
        ref={container}
        role="region"
        aria-label="Map of Sri Lanka. Use arrow keys to pan and plus or minus to zoom."
      />
      {(!api || error) && (
        <div className="atlas-notice" role="status">
          {failed
            ? 'Map unavailable. Browse the destination list below.'
            : error
              ? 'Some map images are unavailable. Try a different layer.'
              : 'Loading map…'}
        </div>
      )}
      {active && (
        <span className="atlas-selected" aria-hidden="true">
          {active.shortName}
        </span>
      )}
      <div className="atlas-legend" aria-label="Map key">
        {Object.entries(categories).map(([id, [label, color]]) => (
          <span key={id} style={{ '--pin': color }}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
