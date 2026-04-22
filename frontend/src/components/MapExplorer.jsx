import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons not showing up in React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapExplorer({ places }) {
  const center = [20.5937, 78.9629]; // Center of India

  return (
    <div className="h-[500px] w-full rounded-xl overflow-hidden shadow-inner border">
      <MapContainer center={center} zoom={5} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {places.map((place) => (
          <Marker 
            key={place._id} 
            position={[place.location.coordinates[1], place.location.coordinates[0]]}
          >
            <Popup>
              <div className="text-center">
                <img src={place.imageUrl} className="w-20 h-20 object-cover rounded mb-2" alt="" />
                <h5 className="font-bold">{place.name}</h5>
                <p className="text-xs text-gray-600">{place.city}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}