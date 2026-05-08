import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { formatCoord, formatTimestamp } from '../utils/formatters';

// Fix Leaflet default icon path issue with Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom ISS icon
const issIcon = L.divIcon({
  className: '',
  html: `<div class="iss-marker" style="
    width: 28px; height: 28px;
    background: linear-gradient(135deg, #6366f1, #818cf8);
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 0 0 0 rgba(99,102,241,0.7);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  ">🛸</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Component to fly map to new position
function FlyToPosition({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo([position.latitude, position.longitude], map.getZoom(), {
        duration: 1.5,
      });
    }
  }, [position, map]);
  return null;
}

export default function ISSMap({ position, positions }) {
  const center = position
    ? [position.latitude, position.longitude]
    : [0, 0];

  // Build path coordinates for polyline
  const pathCoords = positions.map((p) => [p.latitude, p.longitude]);

  return (
    <div className="card overflow-hidden h-[420px] sm:h-[480px]">
      <MapContainer
        center={center}
        zoom={3}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* ISS trajectory path */}
        {pathCoords.length > 1 && (
          <Polyline
            positions={pathCoords}
            pathOptions={{
              color: '#6366f1',
              weight: 2.5,
              opacity: 0.7,
              dashArray: '6 4',
            }}
          />
        )}

        {/* Historical position dots */}
        {positions.slice(0, -1).map((p, i) => (
          <Marker
            key={`${p.timestamp}-${i}`}
            position={[p.latitude, p.longitude]}
            icon={L.divIcon({
              className: '',
              html: `<div style="
                width: 8px; height: 8px;
                background: #818cf8;
                border: 2px solid white;
                border-radius: 50%;
                opacity: ${0.3 + (i / positions.length) * 0.7};
              "></div>`,
              iconSize: [8, 8],
              iconAnchor: [4, 4],
            })}
          >
            <Popup>
              <div className="text-xs">
                <p><strong>Position #{i + 1}</strong></p>
                <p>Lat: {formatCoord(p.latitude)}</p>
                <p>Lon: {formatCoord(p.longitude)}</p>
                <p>Time: {formatTimestamp(p.timestamp)}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Current ISS position */}
        {position && (
          <Marker position={center} icon={issIcon}>
            <Popup>
              <div className="text-sm font-medium">
                <p className="text-indigo-600 font-bold mb-1">🛸 ISS Live Position</p>
                <p>Lat: {formatCoord(position.latitude)}</p>
                <p>Lon: {formatCoord(position.longitude)}</p>
                <p>Updated: {formatTimestamp(position.timestamp)}</p>
              </div>
            </Popup>
          </Marker>
        )}

        <FlyToPosition position={position} />
      </MapContainer>
    </div>
  );
}
