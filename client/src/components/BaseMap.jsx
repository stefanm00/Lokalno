import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

// Početni prikaz: cela Srbija
export const SERBIA = { center: [44.2, 20.9], zoom: 7 };

// Slike markera se uvoze ručno, jer ih Leaflet uz Vite ne pronalazi sam
const icon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

export const MapMarker = (props) => <Marker icon={icon} {...props} />;

const BaseMap = ({ children, ...props }) => (
    <MapContainer className="map" {...props}>
        <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {children}
    </MapContainer>
);

export default BaseMap;
