import { divIcon } from 'leaflet'
import { ArrowUpRight } from 'lucide-react'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const practicePosition: [number, number] = [51.4528656, -0.0850575]

const practiceMarker = divIcon({
  className: 'practice-map-marker',
  html: '<span class="practice-map-marker__pin"><span></span></span>',
  iconSize: [36, 36],
  iconAnchor: [18, 34],
  popupAnchor: [0, -31],
})

export default function PracticeMap() {
  return (
    <MapContainer
      className="practice-leaflet-map"
      center={practicePosition}
      zoom={16}
      scrollWheelZoom={false}
      aria-label="Map of Gilkes Crescent in Dulwich Village"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={practicePosition} icon={practiceMarker}>
        <Popup>
          <div className="map-popup">
            <strong>Dulwich clinical practice</strong>
            <span>Gilkes Crescent, Dulwich Village</span>
            <span>London SE21 7BP</span>
            <a
              href="https://www.openstreetmap.org/?mlat=51.4528656&mlon=-0.0850575#map=17/51.4528656/-0.0850575"
              target="_blank"
              rel="noreferrer"
            >
              Open in OpenStreetMap <ArrowUpRight size={12} />
            </a>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  )
}
