import { useMapEvents } from "react-leaflet";
import BaseMap, { MapMarker, SERBIA } from "./BaseMap.jsx";

const ClickHandler = ({ onPick }) => {
    useMapEvents({
        click: (event) => {
            const { lat, lng } = event.latlng.wrap();
            onPick(lat.toFixed(6), lng.toFixed(6));
        }
    });

    return null;
};

// Biranje lokacije klikom na mapu
const LocationPicker = ({ lat, lng, onPick }) => {
    const hasPosition = lat !== "" && lng !== "";
    const position = [Number(lat), Number(lng)];
    const view = hasPosition ? { center: position, zoom: 13 } : SERBIA;

    return (
        <BaseMap {...view}>
            <ClickHandler onPick={onPick} />
            {hasPosition && <MapMarker position={position} />}
        </BaseMap>
    );
};

export default LocationPicker;
