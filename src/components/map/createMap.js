import * as L from 'leaflet';
import outline from '../../data/sri-lanka.json';
import { mapLocations } from '../../data/mapLocations';

const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
const layers = {
  streets: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', 19, osm],
  satellite: [
    'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg',
    8,
    '<a href="https://www.earthdata.nasa.gov/data/tools/gibs">NASA GIBS · Blue Marble</a>',
  ],
  terrain: [
    'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
    13,
    osm +
      ' · SRTM · <a href="https://opentopomap.org/">OpenTopoMap</a> <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>',
  ],
};
const island = [
  [5.9, 79.48],
  [9.85, 81.93],
];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createMap(node, onPick, onError) {
  const map = L.map(node, {
    zoomControl: false,
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    minZoom: 6.75,
    maxZoom: 16,
    maxBounds: [
      [4, 77],
      [12, 85],
    ],
    maxBoundsViscosity: 0.8,
    zoomAnimation: !reduced(),
    fadeAnimation: !reduced(),
    markerZoomAnimation: !reduced(),
  });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com/">Leaflet</a>');
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  // Keep a local coastline beneath the tiles when an imagery service is slow or unavailable.
  map.createPane('coastline').style.zIndex = 150;
  L.geoJSON(outline, {
    pane: 'coastline',
    interactive: false,
    style: { color: '#6aa595', weight: 1, fillColor: '#e3edcf', fillOpacity: 1 },
  }).addTo(map);

  function fit(places) {
    const compact = node.clientWidth <= 570;
    const bounds = places ? places.map((place) => place.point) : island;
    if (!bounds.length) return;
    map.stop().fitBounds(bounds, {
      animate: false,
      maxZoom: places === mapLocations ? 8 : 11,
      paddingTopLeft: [compact ? 19 : 35, compact ? 108 : 70],
      paddingBottomRight: [compact ? 19 : 45, compact ? 60 : 80],
    });
  }
  // Frame the stops on entry, keeping nearby coastal pins distinct. Reset shows the whole island.
  fit(mapLocations);

  const markers = new Map();
  for (const place of mapLocations) {
    const marker = L.marker(place.point, {
      title: place.name,
      riseOnHover: true,
      icon: L.divIcon({ className: 'atlas-marker', iconSize: [28, 28], html: '<span></span>' }),
    });
    marker.on('add', () => {
      const el = marker.getElement();
      el.setAttribute('aria-label', place.name);
      el.style.setProperty('--pin', place.color);
      el.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          event.stopPropagation();
          onPick(place);
        }
      });
    });
    marker.on('click', () => onPick(place));
    markers.set(place, marker);
  }

  let selected, tiles, flying;
  function display(visible, active) {
    for (const [place, marker] of markers) {
      if (!visible.includes(place)) {
        marker.remove();
        continue;
      }
      if (!map.hasLayer(marker)) marker.addTo(map);
      const current = active === place;
      marker.getElement().setAttribute('aria-pressed', String(current));
      marker.setZIndexOffset(current ? 1000 : 0);
      if (current && !marker.getTooltip()) {
        marker
          .bindTooltip(place.shortName, {
            permanent: true,
            direction: 'top',
            offset: [0, -22],
            className: 'atlas-tip',
          })
          .openTooltip();
      } else if (!current && marker.getTooltip()) marker.unbindTooltip();
    }
    if (
      active &&
      selected &&
      selected !== active &&
      flying !== active &&
      !map.getBounds().pad(-0.12).contains(active.point)
    ) {
      map.panTo(active.point, { animate: !reduced() });
    }
    selected = active;
    flying = null;
  }
  function changeLayer(name) {
    tiles?.remove();
    map.setMaxZoom(name === 'satellite' ? 10 : 16);
    const [url, maxNativeZoom, attribution] = layers[name];
    onError(false);
    const highDensity =
      name === 'streets' && window.devicePixelRatio >= 1.5 && !navigator.connection?.saveData;
    tiles = L.tileLayer(url, {
      attribution,
      maxNativeZoom,
      maxZoom: highDensity ? 17 : 16,
      detectRetina: highDensity,
      noWrap: true,
      updateWhenIdle: true,
    });
    tiles.on('tileerror', (event) => {
      if (event.target === tiles && tiles.getContainer()?.isConnected) onError(true);
    });
    tiles.addTo(map);
  }
  const resize = new ResizeObserver(() => {
    map.invalidateSize({ pan: false });
    fit(mapLocations);
  });
  resize.observe(node);
  return {
    display,
    fit,
    changeLayer,
    fly(place) {
      flying = place;
      map.stop().flyTo(place.point, Math.max(map.getZoom(), 9.5), { animate: !reduced(), duration: 0.8 });
    },
    destroy() {
      resize.disconnect();
      map.remove();
    },
  };
}
